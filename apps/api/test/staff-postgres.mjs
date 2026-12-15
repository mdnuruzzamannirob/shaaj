import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { StaffSessions } from '../dist/identity/staff-session.js';
import { CustomerSessions } from '../dist/identity/customer-session.js';
import { hashPassword } from '../dist/identity/password.js';
import { PrismaService } from '../dist/prisma.service.js';

if (!process.env.SPIKE_DATABASE_URL) throw new Error('Use a disposable PostgreSQL database');
process.env.DATABASE_URL = process.env.SPIKE_DATABASE_URL;
const db = new PrismaService();
const email = `staff-${randomUUID()}@example.test`;
const password = 'Staff test fixture passphrase';
let userId;
try {
  const user = await db.user.create({
    data: { emailNormalized: email, passwordHash: await hashPassword(password), status: 'active', emailVerifiedAt: new Date() },
  });
  userId = user.id;
  const profile = await db.staffProfile.create({
    data: { userId, displayName: 'Synthetic staff', status: 'active' },
  });
  const staff = new StaffSessions(
    db,
    async (_tx, request) => request.staffId === profile.id && request.code === '117123',
    { provisionalMs: 60_000, verifiedMs: 60_000 },
  );
  const customers = new CustomerSessions(db, 60_000);
  assert.equal(await staff.begin(email, 'Incorrect fixture passphrase'), null);
  assert.equal(await customers.signIn(email, password), null);
  const pending = await staff.begin(email, password);
  assert.ok(pending);
  assert.equal(await staff.resolve(pending.token), null);
  assert.equal(await staff.complete(pending.token, '117124'), null);

  const results = await Promise.all([staff.complete(pending.token, '117123'), staff.complete(pending.token, '117123')]);
  const verified = results.filter(Boolean);
  assert.equal(verified.length, 1);
  const [session] = verified;
  assert.notEqual(session.token, pending.token);
  assert.deepEqual(await staff.resolve(session.token), { userId, staffId: profile.id });
  assert.equal(await staff.resolve(pending.token), null);
  assert.equal(await customers.resolve(session.token), null);
  await staff.signOut(session.token);
  assert.equal(await staff.resolve(session.token), null);

  const expired = await staff.begin(email, password);
  assert.ok(expired);
  await db.session.update({
    where: { tokenHash: createHash('sha256').update(expired.token).digest('hex') },
    data: { expiresAt: new Date(0) },
  });
  assert.equal(await staff.complete(expired.token, '117123'), null);

  const another = await staff.begin(email, password);
  const active = await staff.complete(another.token, '117123');
  assert.ok(active);
  await db.staffProfile.update({ where: { id: profile.id }, data: { status: 'inactive' } });
  assert.equal(await staff.resolve(active.token), null);
  assert.equal(await staff.begin(email, password), null);
  console.log('BL-015 staff core: staff isolation, provisional denial, injected factor, racing proof rotation and revocation passed');
} finally {
  try {
    if (userId) await db.$transaction([
      db.session.deleteMany({ where: { userId } }),
      db.staffProfile.deleteMany({ where: { userId } }),
      db.user.delete({ where: { id: userId } }),
    ]);
  } finally {
    await db.onModuleDestroy();
  }
}
