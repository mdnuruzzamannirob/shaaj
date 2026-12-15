import {
  createCipheriv,
  createDecipheriv,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from 'node:crypto';
import type { Prisma } from '../generated/prisma/client';

const algorithm = 'aes-256-gcm';
const stepMs = 30_000;
const envelopeVersion = 'v1';
const encodedPart = /^[A-Za-z0-9_-]+$/;

function boundIdentity(userId: string) {
  return Buffer.from(`shaaj-staff-totp:${userId}`, 'utf8');
}

export function totpCode(secret: Buffer, step: bigint): string {
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(step);
  const digest = createHmac('sha1', secret).update(counter).digest();
  const offset = digest[digest.length - 1] & 15;
  return String(
    (digest.readUInt32BE(offset) & 0x7fffffff) % 1_000_000,
  ).padStart(6, '0');
}

export class StaffTotp {
  private readonly key: Buffer;

  constructor(key: Buffer) {
    if (key.length !== 32)
      throw new Error('TOTP storage requires a 256-bit key');
    this.key = Buffer.from(key);
  }

  seal(userId: string, secret: Buffer): string {
    if (secret.length < 20)
      throw new Error('TOTP seed requires at least 160 bits');
    const nonce = randomBytes(12);
    const cipher = createCipheriv(algorithm, this.key, nonce, {
      authTagLength: 16,
    });
    cipher.setAAD(boundIdentity(userId));
    const sealed = Buffer.concat([cipher.update(secret), cipher.final()]);
    return [
      envelopeVersion,
      nonce.toString('base64url'),
      cipher.getAuthTag().toString('base64url'),
      sealed.toString('base64url'),
    ].join('.');
  }

  private open(userId: string, envelope: string): Buffer | null {
    const parts = envelope.split('.');
    if (parts.length !== 4 || parts[0] !== envelopeVersion) return null;
    if (parts.slice(1).some((part) => !encodedPart.test(part))) return null;
    const [, nonce, tag, sealed] = parts;
    const nonceBytes = Buffer.from(nonce, 'base64url');
    const tagBytes = Buffer.from(tag, 'base64url');
    if (nonceBytes.length !== 12 || tagBytes.length !== 16) return null;

    try {
      const decoder = createDecipheriv(algorithm, this.key, nonceBytes, {
        authTagLength: 16,
      });
      decoder.setAAD(boundIdentity(userId));
      decoder.setAuthTag(tagBytes);
      return Buffer.concat([
        decoder.update(Buffer.from(sealed, 'base64url')),
        decoder.final(),
      ]);
    } catch {
      return null;
    }
  }

  async verify(
    tx: Prisma.TransactionClient,
    challenge: { staffId: string; code: string },
  ): Promise<boolean> {
    if (!/^\d{6}$/.test(challenge.code)) return false;

    const [credential] = await tx.$queryRaw<
      {
        id: string;
        userId: string;
        encryptedSecret: string;
        lastUsedStep: bigint | null;
      }[]
    >`
      SELECT m.id, m.user_id AS "userId", m.encrypted_secret AS "encryptedSecret",
        m.last_used_step AS "lastUsedStep"
      FROM mfa_credentials m JOIN staff_profiles p ON p.user_id=m.user_id
      WHERE p.id=${challenge.staffId}::uuid AND p.status='active' AND m.verified_at IS NOT NULL
      FOR UPDATE OF m
    `;
    if (!credential) return false;

    const [time] = await tx.$queryRaw<
      { now: Date }[]
    >`SELECT clock_timestamp() AS "now"`;
    const secret = this.open(credential.userId, credential.encryptedSecret);
    if (!secret) return false;

    try {
      const candidate = Buffer.from(challenge.code, 'ascii');
      const current = BigInt(Math.floor(time.now.valueOf() / stepMs));
      for (const step of [current, current - 1n]) {
        if (
          step < 0n ||
          (credential.lastUsedStep !== null && step <= credential.lastUsedStep)
        )
          continue;
        const code = Buffer.from(totpCode(secret, step), 'ascii');
        if (!timingSafeEqual(candidate, code)) continue;
        await tx.mfaCredential.update({
          where: { id: credential.id },
          data: { lastUsedStep: step },
        });
        return true;
      }
      return false;
    } finally {
      secret.fill(0);
    }
  }
}
