import { createHash, randomBytes } from 'node:crypto';
import type { Prisma, PrismaClient } from '../generated/prisma/client';
import { verifyPassword } from './password';
import { normalizeEmail } from './registration';

const audience = 'staff';
const proofShape = /^[A-Za-z0-9_-]{43}$/;
const digest = (token: string) =>
  createHash('sha256').update(token).digest('hex');

type VerifyActiveFactor = (
  tx: Prisma.TransactionClient,
  challenge: { staffId: string; code: string },
) => Promise<boolean>;

async function lockActiveStaff(tx: Prisma.TransactionClient, userId: string) {
  const [staff] = await tx.$queryRaw<{ id: string; passwordHash: string }[]>`
    SELECT p.id, u.password_hash AS "passwordHash"
    FROM users u JOIN staff_profiles p ON p.user_id=u.id
    WHERE u.id=${userId}::uuid AND u.status='active' AND p.status='active'
      AND u.email_verified_at IS NOT NULL
    FOR UPDATE OF u, p
  `;
  return staff;
}

async function issue(
  tx: Prisma.TransactionClient,
  userId: string,
  lifetime: number,
  factorAt: Date | null,
) {
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + lifetime);
  await tx.session.create({
    data: {
      userId,
      tokenHash: digest(token),
      audience,
      expiresAt,
      mfaVerifiedAt: factorAt,
    },
  });
  return { token, expiresAt };
}

/**
 * Authentication boundary only. The verifier must consume any replay protection
 * in this transaction. The caller must never map a provisional result to a staff grant.
 */
export class StaffSessions {
  constructor(
    private readonly db: PrismaClient,
    private readonly verifyActiveFactor: VerifyActiveFactor,
    private readonly lifetime: { provisionalMs: number; verifiedMs: number },
  ) {
    if (
      !Number.isSafeInteger(lifetime.provisionalMs) ||
      lifetime.provisionalMs < 1 ||
      lifetime.provisionalMs > 300_000 ||
      !Number.isSafeInteger(lifetime.verifiedMs) ||
      lifetime.verifiedMs < 1 ||
      lifetime.verifiedMs > 86_400_000
    ) {
      throw new Error('Invalid staff session lifetimes');
    }
  }

  async begin(email: string, password: string) {
    const user = await this.db.user.findUnique({
      where: { emailNormalized: normalizeEmail(email) },
      select: { id: true, passwordHash: true },
    });
    const valid = await verifyPassword(password, user?.passwordHash);
    if (!valid || !user) return null;

    return this.db.$transaction(async (tx) => {
      const active = await lockActiveStaff(tx, user.id);
      if (!active || user.passwordHash !== active.passwordHash) return null;
      return issue(tx, user.id, this.lifetime.provisionalMs, null);
    });
  }

  async complete(provisionalToken: string, code: string) {
    if (!proofShape.test(provisionalToken) || !/^\d{6}$/.test(code))
      return null;
    const tokenHash = digest(provisionalToken);
    const source = await this.db.session.findUnique({
      where: { tokenHash },
      select: { userId: true, audience: true },
    });
    if (source?.audience !== audience) return null;

    return this.db.$transaction(async (tx) => {
      const staff = await lockActiveStaff(tx, source.userId);
      if (!staff) return null;

      const [pending] = await tx.$queryRaw<{ id: string }[]>`
        SELECT id FROM sessions WHERE token_hash=${tokenHash} AND audience=${audience}
          AND revoked_at IS NULL AND mfa_verified_at IS NULL AND expires_at>clock_timestamp()
        FOR UPDATE
      `;
      if (
        !pending ||
        !(await this.verifyActiveFactor(tx, { staffId: staff.id, code }))
      )
        return null;

      const now = new Date();
      const retired = await tx.$executeRaw`
        UPDATE sessions SET revoked_at=clock_timestamp()
        WHERE id=${pending.id}::uuid AND expires_at>clock_timestamp()
      `;
      if (retired !== 1) return null;
      return issue(tx, source.userId, this.lifetime.verifiedMs, now);
    });
  }

  async resolve(token: string) {
    if (!proofShape.test(token)) return null;
    const [staff] = await this.db.$queryRaw<
      { userId: string; staffId: string }[]
    >`
      SELECT u.id AS "userId", p.id AS "staffId"
      FROM sessions s JOIN users u ON u.id=s.user_id
      JOIN staff_profiles p ON p.user_id=u.id
      WHERE s.token_hash=${digest(token)} AND s.audience=${audience}
        AND s.mfa_verified_at IS NOT NULL AND s.revoked_at IS NULL AND s.expires_at>clock_timestamp()
        AND u.status='active' AND u.email_verified_at IS NOT NULL AND p.status='active'
    `;
    return staff ?? null;
  }

  async signOut(token: string): Promise<void> {
    if (!proofShape.test(token)) return;
    await this.db.session.updateMany({
      where: { tokenHash: digest(token), audience, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}
