import assert from 'node:assert/strict';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { PrismaService } from '../dist/prisma.service.js';
import { StaffAuthorization } from '../dist/identity/staff-authorization.js';
import { StaffLifecycle } from '../dist/identity/staff-lifecycle.js';

if (!process.env.SPIKE_DATABASE_URL) throw new Error('Use a disposable PostgreSQL database');
process.env.DATABASE_URL = process.env.SPIKE_DATABASE_URL;
const db = new PrismaService();
const run = randomUUID();
const action = 'staff.create_activate_deactivate';
const authorization = new StaffAuthorization(db, new Set([action]));
const ids = [];
let roleId;
let permissionId;
const hash = (token) => createHash('sha256').update(token).digest('hex');

async function fixture(label) {
  const user = await db.user.create({
    data: { emailNormalized: `${label}-${run}@example.test`, passwordHash: 'synthetic', status: 'active', emailVerifiedAt: new Date() },
  });
  ids.push(user.id);
  const staff = await db.staffProfile.create({ data: { userId: user.id, displayName: label, status: 'active' } });
  const token = randomBytes(32).toString('base64url');
  await db.session.create({
    data: { userId: user.id, tokenHash: hash(token), audience: 'staff', mfaVerifiedAt: new Date(), expiresAt: new Date(Date.now() + 60_000) },
  });
  return { userId: user.id, staffId: staff.id, token };
}

try {
  const actor = await fixture('operator');
  const target = await fixture('target');
  const outsider = await fixture('outside-scope');

  const role = await db.role.create({ data: { code: `fixture-${run}`, name: 'Synthetic lifecycle role' } });
  roleId = role.id;
  const permission = await db.permission.create({ data: { code: action, description: 'Synthetic test action' } });
  permissionId = permission.id;
  await db.userRole.create({ data: { userId: actor.userId, roleId, grantedBy: outsider.userId } });
  await db.rolePermission.create({ data: { roleId, permissionId } });

  const canManage = (_tx, actorId, targetId) => Promise.resolve(actorId === actor.userId && targetId === target.userId);
  const audit = [];
  const lifecycle = new StaffLifecycle(authorization, canManage, async (_tx, event) => { audit.push(event); });
  assert.equal(await lifecycle.deactivate(actor.token, actor.staffId), false);
  assert.equal(await lifecycle.deactivate(actor.token, outsider.staffId), false);

  const writeFails = new StaffLifecycle(authorization, canManage, async () => { throw new Error('audit unavailable'); });
  await assert.rejects(writeFails.deactivate(actor.token, target.staffId), /audit unavailable/);
  assert.equal((await db.staffProfile.findUniqueOrThrow({ where: { id: target.staffId } })).status, 'active');
  assert.equal((await db.session.findUniqueOrThrow({ where: { tokenHash: hash(target.token) } })).revokedAt, null);

  assert.equal(await lifecycle.deactivate(actor.token, target.staffId), true);
  assert.deepEqual(audit, [{
    type: 'staff.deactivated', actorUserId: actor.userId, targetUserId: target.userId, targetStaffId: target.staffId,
  }]);
  assert.equal((await db.staffProfile.findUniqueOrThrow({ where: { id: target.staffId } })).status, 'inactive');
  assert.ok((await db.session.findUniqueOrThrow({ where: { tokenHash: hash(target.token) } })).revokedAt);
  assert.equal(await lifecycle.deactivate(actor.token, target.staffId), false);
  assert.equal(audit.length, 1);
  console.log('BL-017 core: scoped deactivation, session revocation and audit rollback passed');
} finally {
  try {
    if (roleId) await db.$transaction([
      db.rolePermission.deleteMany({ where: { roleId } }),
      db.userRole.deleteMany({ where: { roleId } }),
      db.role.delete({ where: { id: roleId } }),
    ]);
    if (permissionId) await db.permission.delete({ where: { id: permissionId } });
    await db.$transaction([
      db.session.deleteMany({ where: { userId: { in: ids } } }),
      db.staffProfile.deleteMany({ where: { userId: { in: ids } } }),
      db.user.deleteMany({ where: { id: { in: ids } } }),
    ]);
  } finally {
    await db.onModuleDestroy();
  }
}
