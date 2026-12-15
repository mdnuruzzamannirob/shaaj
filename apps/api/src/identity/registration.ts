import { BadRequestException } from '@nestjs/common';
import { argon2, createHash, randomBytes } from 'node:crypto';
import { promisify } from 'node:util';
import type { Prisma, PrismaClient } from '../generated/prisma/client';

const derive = promisify(argon2);
const passwordParameters = {
  memory: 19456,
  passes: 2,
  parallelism: 1,
  tagLength: 32,
};
const promiseStatus = { status: 'verification_required' } as const;
const verificationPurpose = 'verify_email';

type RegistrationInput = {
  email: string;
  password: string;
  fullName: string;
  phone: string;
};

type VerificationDelivery = (
  transaction: Prisma.TransactionClient,
  proof: { userId: string; email: string; token: string; expiresAt: Date },
) => Promise<void>;

function normalize(input: RegistrationInput) {
  const email = input.email.trim().toLowerCase();
  const fullName = input.fullName.trim().normalize('NFC');
  const phone = input.phone.trim().replace(/^\+880/, '0');
  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    fullName.length < 1 ||
    fullName.length > 120 ||
    !/^01[3-9]\d{8}$/.test(phone) ||
    Array.from(input.password).length < 15 ||
    Buffer.byteLength(input.password, 'utf8') > 512
  ) {
    throw new BadRequestException('Invalid registration input');
  }
  return { email, fullName, phone };
}

async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const digest = await derive('argon2id', {
    ...passwordParameters,
    message: password,
    nonce: salt,
  });
  const phcBase64 = (value: Buffer) =>
    value.toString('base64').replace(/=+$/, '');
  return `$argon2id$v=19$m=${passwordParameters.memory},t=${passwordParameters.passes},p=${passwordParameters.parallelism}$${phcBase64(salt)}$${phcBase64(digest)}`;
}

function tokenDigest(token: string) {
  return createHash('sha256').update(token).digest('hex');
}

/**
 * The caller supplies an atomic delivery-intent writer. HTTP activation depends
 * on the durable outbox and on the reviewed public registration contract.
 */
export class Registration {
  constructor(
    private readonly db: PrismaClient,
    private readonly deliverVerification: VerificationDelivery,
    private readonly proofLifetimeMs: number,
  ) {
    if (!Number.isSafeInteger(proofLifetimeMs) || proofLifetimeMs <= 0) {
      throw new Error('A positive verification proof lifetime is required');
    }
  }

  async register(input: RegistrationInput) {
    const { email, fullName, phone } = normalize(input);
    const passwordHash = await hashPassword(input.password);
    const token = randomBytes(32).toString('base64url');

    await this.db.$transaction(async (tx) => {
      const [user] = await tx.user.createManyAndReturn({
        data: {
          emailNormalized: email,
          passwordHash,
          status: 'pending_verification',
        },
        skipDuplicates: true,
        select: { id: true },
      });

      if (!user) return;

      const expiresAt = new Date(Date.now() + this.proofLifetimeMs);
      await tx.customer.create({ data: { userId: user.id, fullName, phone } });
      await tx.authToken.create({
        data: {
          userId: user.id,
          purpose: verificationPurpose,
          tokenHash: tokenDigest(token),
          expiresAt,
        },
      });
      await this.deliverVerification(tx, {
        userId: user.id,
        email,
        token,
        expiresAt,
      });
    });

    return promiseStatus;
  }

  async verifyEmail(token: string): Promise<boolean> {
    if (!/^[A-Za-z0-9_-]{43}$/.test(token)) return false;
    const now = new Date();

    return this.db.$transaction(async (tx) => {
      const [proof] = await tx.$queryRaw<{ userId: string }[]>`
        UPDATE auth_tokens SET consumed_at = clock_timestamp()
        WHERE token_hash = ${tokenDigest(token)} AND purpose = ${verificationPurpose}
          AND consumed_at IS NULL AND expires_at > clock_timestamp()
        RETURNING user_id AS "userId"
      `;
      if (!proof) return false;

      const updated = await tx.user.updateMany({
        where: {
          id: proof.userId,
          status: 'pending_verification',
          emailVerifiedAt: null,
        },
        data: { status: 'active', emailVerifiedAt: now },
      });
      return updated.count === 1;
    });
  }
}
