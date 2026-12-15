import { createHash } from 'node:crypto';
import type { Prisma, PrismaClient } from '../generated/prisma/client';

type StaffActor = { userId: string; staffId: string };
type ScopedAction<T> = {
  // This predicate must lock the relevant resource for mutating commands.
  // Call sites bind ownership, record visibility and workflow state here.
  canAccess: (
    tx: Prisma.TransactionClient,
    staff: StaffActor,
  ) => Promise<boolean>;
  perform: (tx: Prisma.TransactionClient, staff: StaffActor) => Promise<T>;
};

const tokenShape = /^[A-Za-z0-9_-]{43}$/;

export class StaffAuthorization {
  private readonly approvedActions: ReadonlySet<string>;

  constructor(
    private readonly db: PrismaClient,
    approvedActions: ReadonlySet<string>,
  ) {
    this.approvedActions = new Set(approvedActions);
  }

  async run<T>(token: string, action: string, operation: ScopedAction<T>) {
    if (!tokenShape.test(token) || !this.approvedActions.has(action))
      return null;
    const tokenHash = createHash('sha256').update(token).digest('hex');
    const source = await this.db.session.findUnique({
      where: { tokenHash },
      select: { userId: true, audience: true },
    });
    if (source?.audience !== 'staff') return null;

    return this.db.$transaction(async (tx) => {
      const [staff] = await tx.$queryRaw<StaffActor[]>`
        SELECT u.id AS "userId", p.id AS "staffId"
        FROM users u JOIN staff_profiles p ON p.user_id=u.id
        WHERE u.id=${source.userId}::uuid AND u.status='active'
          AND u.email_verified_at IS NOT NULL AND p.status='active'
        FOR UPDATE OF u, p
      `;
      if (!staff) return null;

      const [session] = await tx.$queryRaw<{ id: string }[]>`
        SELECT id FROM sessions
        WHERE token_hash=${tokenHash} AND user_id=${staff.userId}::uuid AND audience='staff'
          AND revoked_at IS NULL AND expires_at>clock_timestamp() AND mfa_verified_at IS NOT NULL
        FOR UPDATE
      `;
      if (!session) return null;

      const grants = await tx.$queryRaw<{ roleId: string }[]>`
        SELECT ur.role_id AS "roleId"
        FROM user_roles ur
        JOIN role_permissions rp ON rp.role_id=ur.role_id
        JOIN permissions p ON p.id=rp.permission_id
        WHERE ur.user_id=${staff.userId}::uuid AND p.code=${action}
        ORDER BY ur.role_id
        FOR SHARE OF ur, rp, p
      `;
      if (!grants.length || !(await operation.canAccess(tx, staff)))
        return null;
      return { value: await operation.perform(tx, staff) };
    });
  }
}
