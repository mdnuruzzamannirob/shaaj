import assert from 'node:assert/strict';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { setTimeout as wait } from 'node:timers/promises';
import pg from 'pg';
import { StaffAuthorization } from '../dist/identity/staff-authorization.js';
import { PrismaService } from '../dist/prisma.service.js';

const databaseUrl = process.env.SPIKE_DATABASE_URL;
if (!databaseUrl) throw new Error('Use a disposable PostgreSQL database');
process.env.DATABASE_URL = databaseUrl;
const db = new PrismaService();
const revoker = new pg.Client({ connectionString: databaseUrl });
const run = randomUUID();
const approvedCode = `fixture:${run}:read`;
const candidateCode = `fixture:${run}:candidate`;
const authorization = new StaffAuthorization(db, new Set([approvedCode]));
let userId;
let roleId;
const pause = Promise.withResolvers();
const entered = Promise.withResolvers();
let revocation;
let pendingAccess;

async function sessionFor(audience, factorVerified) {
  const token = randomBytes(32).toString('base64url');
  await db.session.create({
    data: {
      userId,
      tokenHash: createHash('sha256').update(token).digest('hex'),
      audience,
      expiresAt: new Date(Date.now() + 60_000),
      mfaVerifiedAt: factorVerified ? new Date() : null,
    },
  });
  return token;
}

try {
  const user = await db.user.create({
    data: { emailNormalized: `authz-${run}@example.test`, passwordHash: 'fixture', status: 'active', emailVerifiedAt: new Date() },
  });
  userId = user.id;
  const staff = await db.staffProfile.create({
    data: { userId, displayName: 'Fixture operator', status: 'active' },
  });
  await db.customer.create({ data: { userId, fullName: 'Fixture operator', phone: '01712345678' } });
  const role = await db.role.create({ data: { code: `fixture:${run}`, name: 'Fixture role' } });
  roleId = role.id;
  const approved = await db.permission.create({ data: { code: approvedCode, description: 'Fixture scope' } });
  const candidate = await db.permission.create({ data: { code: candidateCode, description: 'Fixture candidate' } });

  // Seed synthetic associations directly. The application authorizes no real grant by default.
  await db.userRole.create({ data: { userId, roleId, grantedBy: userId } });
  await db.rolePermission.createMany({ data: [
    { roleId, permissionId: approved.id }, { roleId, permissionId: candidate.id },
  ] });
  const token = await sessionFor('staff', true);
  const pending = await sessionFor('staff', false);
  const customer = await sessionFor('customer', false);
  let executions = 0;
  const own = {
    canAccess: async (_tx, actor) => actor.staffId === staff.id,
    perform: async () => ++executions,
  };
  const denied = [
    [pending, approvedCode, own],
    [customer, approvedCode, own],
    [token, candidateCode, own],
    [token, approvedCode, { ...own, canAccess: async () => false }],
  ];
  for (const [proof, action, scoped] of denied) {
    assert.equal(await authorization.run(proof, action, scoped), null);
  }
  assert.equal(executions, 0);
  assert.deepEqual(await authorization.run(token, approvedCode, own), { value: 1 });

  await revoker.connect();
  const { rows: [{ pid }] } = await revoker.query('SELECT pg_backend_pid() AS pid');
  pendingAccess = authorization.run(token, approvedCode, {
    ...own,
    perform: async () => {
      entered.resolve();
      await pause.promise;
      return ++executions;
    },
  });
  await Promise.race([
    entered.promise,
    pendingAccess.then(() => { throw new Error('Protected callback was never entered'); }),
  ]);
  revocation = revoker.query('DELETE FROM role_permissions WHERE role_id=$1 AND permission_id=$2', [roleId, approved.id]);
  let blocked = false;
  try {
    for (let attempt = 0; attempt < 50; attempt += 1) {
      const [{ waiting }] = await db.$queryRaw`SELECT cardinality(pg_blocking_pids(${pid}::int))>0 AS waiting`;
      if (waiting) {
        blocked = true;
        break;
      }
      await wait(15);
    }
  } finally {
    pause.resolve();
  }
  assert.equal(blocked, true, 'revocation waits for an earlier protected transaction');
  assert.deepEqual(await pendingAccess, { value: 2 });
  assert.equal((await revocation).rowCount, 1);
  assert.equal(await authorization.run(token, approvedCode, own), null);
  assert.equal(executions, 2);
  console.log('BL-016 core: deny by default, scope/state, MFA/audience and observed revocation serialization passed');
} finally {
  pause.resolve();
  await Promise.allSettled([revocation ?? Promise.resolve(), pendingAccess ?? Promise.resolve()]);
  try {
    if (roleId) await db.$transaction([
      db.rolePermission.deleteMany({ where: { roleId } }),
      db.userRole.deleteMany({ where: { roleId } }),
      db.role.delete({ where: { id: roleId } }),
    ]);
    await db.permission.deleteMany({ where: { code: { in: [approvedCode, candidateCode] } } });
    if (userId) await db.$transaction([
      db.customer.deleteMany({ where: { userId } }),
      db.session.deleteMany({ where: { userId } }),
      db.staffProfile.deleteMany({ where: { userId } }),
      db.user.delete({ where: { id: userId } }),
    ]);
  } finally {
    await db.onModuleDestroy();
    await revoker.end();
  }
}
