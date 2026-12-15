import type { Prisma } from '../generated/prisma/client';
import { StaffAuthorization } from './staff-authorization';

const action = 'staff.create_activate_deactivate';
const idShape = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

type DeactivationAudit = (
  tx: Prisma.TransactionClient,
  event: {
    type: 'staff.deactivated';
    actorUserId: string;
    targetUserId: string;
    targetStaffId: string;
  },
) => Promise<void>;

type IsAllowedStaffTarget = (
  tx: Prisma.TransactionClient,
  actorUserId: string,
  targetUserId: string,
) => Promise<boolean>;

export class StaffLifecycle {
  constructor(
    private readonly authorization: StaffAuthorization,
    private readonly isAllowedTarget: IsAllowedStaffTarget,
    private readonly recordAudit: DeactivationAudit,
  ) {}

  async deactivate(token: string, targetStaffId: string): Promise<boolean> {
    if (!idShape.test(targetStaffId)) return false;

    let target: { userId: string } | undefined;
    const result = await this.authorization.run(token, action, {
      canAccess: async (tx, actor) => {
        const [active] = await tx.$queryRaw<{ userId: string }[]>`
          SELECT p.user_id AS "userId"
          FROM staff_profiles p JOIN users u ON u.id=p.user_id
          WHERE p.id=${targetStaffId}::uuid AND p.status='active'
          FOR UPDATE OF u, p
        `;
        if (!active || active.userId === actor.userId) return false;
        if (!(await this.isAllowedTarget(tx, actor.userId, active.userId)))
          return false;
        target = active;
        return true;
      },
      perform: async (tx, actor) => {
        if (!target) throw new Error('Verified lifecycle target missing');
        await tx.staffProfile.update({
          where: { id: targetStaffId },
          data: { status: 'inactive' },
        });
        await tx.session.updateMany({
          where: { userId: target.userId, audience: 'staff', revokedAt: null },
          data: { revokedAt: new Date() },
        });
        await this.recordAudit(tx, {
          type: 'staff.deactivated',
          actorUserId: actor.userId,
          targetUserId: target.userId,
          targetStaffId,
        });
      },
    });
    return result !== null;
  }
}
