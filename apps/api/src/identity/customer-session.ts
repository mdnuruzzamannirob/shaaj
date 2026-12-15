import { createHash, randomBytes } from 'node:crypto';
import type { PrismaClient } from '../generated/prisma/client';
import { verifyPassword } from './password';
import { normalizeEmail } from './registration';

const audience = 'customer';
const digest = (token: string) =>
  createHash('sha256').update(token).digest('hex');
const tokenPattern = /^[A-Za-z0-9_-]{43}$/;

export class CustomerSessions {
  constructor(
    private readonly db: PrismaClient,
    private readonly lifetimeMs: number,
  ) {
    if (
      !Number.isSafeInteger(lifetimeMs) ||
      lifetimeMs <= 0 ||
      lifetimeMs > 86_400_000
    ) {
      throw new Error(
        'A positive customer session lifetime within 24 hours is required',
      );
    }
  }

  async signIn(email: string, password: string) {
    const candidate = await this.db.user.findUnique({
      where: { emailNormalized: normalizeEmail(email) },
      select: {
        id: true,
        passwordHash: true,
        status: true,
        emailVerifiedAt: true,
      },
    });
    const valid = await verifyPassword(password, candidate?.passwordHash);
    if (
      !valid ||
      !candidate ||
      candidate.status !== 'active' ||
      !candidate.emailVerifiedAt
    )
      return null;

    const token = randomBytes(32).toString('base64url');
    return this.db.$transaction(async (tx) => {
      const [account] = await tx.$queryRaw<{ customerId: string }[]>`
        SELECT c.id AS "customerId"
        FROM users AS u JOIN customers AS c ON c.user_id=u.id
        WHERE u.id=${candidate.id}::uuid AND u.password_hash=${candidate.passwordHash}
          AND u.status='active' AND u.email_verified_at IS NOT NULL
        FOR UPDATE OF u
      `;
      if (!account) return null;
      const expiresAt = new Date(Date.now() + this.lifetimeMs);
      await tx.session.create({
        data: {
          userId: candidate.id,
          tokenHash: digest(token),
          audience,
          expiresAt,
        },
      });
      return { token, expiresAt };
    });
  }

  async resolve(token: string) {
    if (!tokenPattern.test(token)) return null;
    const [result] = await this.db.$queryRaw<
      { userId: string; customerId: string }[]
    >`
      SELECT u.id AS "userId", c.id AS "customerId"
      FROM sessions AS s JOIN users AS u ON u.id=s.user_id
      JOIN customers AS c ON c.user_id=u.id
      WHERE s.token_hash=${digest(token)} AND s.audience=${audience}
        AND s.revoked_at IS NULL AND s.expires_at>clock_timestamp()
        AND u.status='active' AND u.email_verified_at IS NOT NULL
    `;
    return result ?? null;
  }

  async signOut(token: string): Promise<void> {
    if (!tokenPattern.test(token)) return;
    await this.db.session.updateMany({
      where: { tokenHash: digest(token), audience, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}
