import { BadRequestException } from '@nestjs/common';
import { createHash, randomBytes } from 'node:crypto';
import type { Prisma, PrismaClient } from '../generated/prisma/client';
import { hashPassword, isAcceptablePassword } from './password';
import { normalizeFullName, normalizePhone } from './profile-fields';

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

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function normalize(input: RegistrationInput) {
  const email = normalizeEmail(input.email);
  const fullName = normalizeFullName(input.fullName);
  const phone = normalizePhone(input.phone);
  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !fullName ||
    !phone ||
    !isAcceptablePassword(input.password)
  ) {
    throw new BadRequestException('Invalid registration input');
  }
  return { email, fullName, phone };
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

      await tx.customer.create({ data: { userId: user.id, fullName, phone } });
      await this.queueVerification(tx, user.id, email);
    });

    return promiseStatus;
  }

  async resend(emailInput: string) {
    const email = normalizeEmail(emailInput);
    const match = await this.db.user.findUnique({
      where: { emailNormalized: email },
      select: { id: true },
    });
    if (!match) return promiseStatus;

    await this.db.$transaction(async (tx) => {
      if (!(await this.lockPending(tx, match.id))) return;
      await tx.authToken.updateMany({
        where: {
          userId: match.id,
          purpose: verificationPurpose,
          consumedAt: null,
        },
        data: { consumedAt: new Date() },
      });
      await this.queueVerification(tx, match.id, email);
    });

    return promiseStatus;
  }

  async verifyEmail(token: string): Promise<boolean> {
    if (!/^[A-Za-z0-9_-]{43}$/.test(token)) return false;
    const tokenHash = tokenDigest(token);
    const proof = await this.db.authToken.findUnique({
      where: { tokenHash },
      select: { userId: true, purpose: true },
    });
    if (proof?.purpose !== verificationPurpose) return false;

    return this.db.$transaction(async (tx) => {
      if (!(await this.lockPending(tx, proof.userId))) return false;
      const [consumed] = await tx.$queryRaw<{ consumedAt: Date }[]>`
        UPDATE auth_tokens SET consumed_at = clock_timestamp()
        WHERE token_hash=${tokenHash} AND purpose=${verificationPurpose}
          AND user_id=${proof.userId}::uuid AND consumed_at IS NULL
          AND expires_at > clock_timestamp()
        RETURNING consumed_at AS "consumedAt"
      `;
      if (!consumed) return false;

      await tx.user.update({
        where: { id: proof.userId },
        data: { status: 'active', emailVerifiedAt: consumed.consumedAt },
      });
      return true;
    });
  }

  private async lockPending(tx: Prisma.TransactionClient, id: string) {
    const [customer] = await tx.$queryRaw<{ id: string }[]>`
      SELECT u.id FROM users u JOIN customers c ON c.user_id=u.id
      WHERE u.id=${id}::uuid AND u.status='pending_verification' AND u.email_verified_at IS NULL
      FOR UPDATE OF u
    `;
    return customer;
  }

  private async queueVerification(
    tx: Prisma.TransactionClient,
    userId: string,
    email: string,
  ) {
    const token = randomBytes(32).toString('base64url');
    const expiresAt = new Date(Date.now() + this.proofLifetimeMs);
    await tx.authToken.create({
      data: {
        userId,
        purpose: verificationPurpose,
        tokenHash: tokenDigest(token),
        expiresAt,
      },
    });
    await this.deliverVerification(tx, { userId, email, token, expiresAt });
  }
}
