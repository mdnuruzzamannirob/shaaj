import { BadRequestException } from '@nestjs/common';
import { createHash, randomBytes } from 'node:crypto';
import type { Prisma, PrismaClient } from '../generated/prisma/client';
import { hashPassword, isAcceptablePassword, verifyPassword } from './password';
import { normalizeEmail } from './registration';

const purpose = 'password_reset';
const resetAck = { status: 'request_received' } as const;
const tokenPattern = /^[A-Za-z0-9_-]{43}$/;
const digest = (token: string) =>
  createHash('sha256').update(token).digest('hex');

type ResetDelivery = (
  tx: Prisma.TransactionClient,
  proof: { email: string; userId: string; token: string; expiresAt: Date },
) => Promise<void>;

async function lockVerifiedCustomer(tx: Prisma.TransactionClient, id: string) {
  const [user] = await tx.$queryRaw<{ id: string; passwordHash: string }[]>`
    SELECT u.id, u.password_hash AS "passwordHash" FROM users u
    JOIN customers c ON c.user_id = u.id
    WHERE u.id=${id}::uuid AND u.status='active' AND u.email_verified_at IS NOT NULL
    FOR UPDATE OF u
  `;
  return user;
}

async function replacePassword(
  tx: Prisma.TransactionClient,
  userId: string,
  passwordHash: string,
) {
  const now = new Date();
  await tx.user.update({ where: { id: userId }, data: { passwordHash } });
  await tx.session.updateMany({
    where: { userId, revokedAt: null },
    data: { revokedAt: now },
  });
  await tx.authToken.updateMany({
    where: { userId, purpose, consumedAt: null },
    data: { consumedAt: now },
  });
}

function validatePassword(password: string): void {
  if (!isAcceptablePassword(password))
    throw new BadRequestException('Invalid new password');
}

export class PasswordLifecycle {
  constructor(
    private readonly db: PrismaClient,
    private readonly deliverReset: ResetDelivery,
    private readonly proofLifetimeMs: number,
  ) {
    if (!Number.isSafeInteger(proofLifetimeMs) || proofLifetimeMs <= 0) {
      throw new Error('A positive recovery proof lifetime is required');
    }
  }

  async request(emailInput: string) {
    const email = normalizeEmail(emailInput);
    const match = await this.db.user.findUnique({
      where: { emailNormalized: email },
      select: { id: true },
    });
    if (!match) return resetAck;

    await this.db.$transaction(async (tx) => {
      const user = await lockVerifiedCustomer(tx, match.id);
      if (!user) return;

      const token = randomBytes(32).toString('base64url');
      const expiresAt = new Date(Date.now() + this.proofLifetimeMs);
      await tx.authToken.create({
        data: { userId: user.id, purpose, tokenHash: digest(token), expiresAt },
      });
      await this.deliverReset(tx, { email, userId: user.id, token, expiresAt });
    });
    return resetAck;
  }

  async reset(token: string, newPassword: string): Promise<boolean> {
    validatePassword(newPassword);
    if (!tokenPattern.test(token)) return false;
    const tokenHash = digest(token);
    const proof = await this.db.authToken.findUnique({
      where: { tokenHash },
      select: { userId: true, purpose: true },
    });
    if (!proof || proof.purpose !== purpose) return false;
    const newHash = await hashPassword(newPassword);

    return this.db.$transaction(async (tx) => {
      const user = await lockVerifiedCustomer(tx, proof.userId);
      if (!user) return false;
      const consumed = await tx.$executeRaw`
        UPDATE auth_tokens SET consumed_at = clock_timestamp()
        WHERE token_hash=${tokenHash} AND user_id=${user.id}::uuid AND purpose=${purpose}
          AND consumed_at IS NULL AND expires_at > clock_timestamp()
      `;
      if (consumed !== 1) return false;
      await replacePassword(tx, user.id, newHash);
      return true;
    });
  }

  async change(
    sessionToken: string,
    currentPassword: string,
    newPassword: string,
  ): Promise<boolean> {
    validatePassword(newPassword);
    if (!tokenPattern.test(sessionToken)) return false;
    const tokenHash = digest(sessionToken);
    const session = await this.db.session.findUnique({
      where: { tokenHash },
      select: {
        audience: true,
        user: { select: { id: true, passwordHash: true } },
      },
    });
    if (
      session?.audience !== 'customer' ||
      !(await verifyPassword(currentPassword, session.user.passwordHash))
    ) {
      return false;
    }
    const newHash = await hashPassword(newPassword);

    return this.db.$transaction(async (tx) => {
      const user = await lockVerifiedCustomer(tx, session.user.id);
      if (!user || user.passwordHash !== session.user.passwordHash)
        return false;
      const [active] = await tx.$queryRaw<{ id: string }[]>`
        SELECT id FROM sessions
        WHERE token_hash=${tokenHash} AND user_id=${user.id}::uuid AND audience='customer'
          AND revoked_at IS NULL AND expires_at > clock_timestamp()
        FOR UPDATE
      `;
      if (!active) return false;
      await replacePassword(tx, user.id, newHash);
      return true;
    });
  }
}
