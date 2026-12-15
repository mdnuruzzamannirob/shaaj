import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import { PrismaService } from '../dist/prisma.service.js';
import { hashPassword } from '../dist/identity/password.js';
import { StaffSessions } from '../dist/identity/staff-session.js';
import { StaffTotp, totpCode } from '../dist/identity/staff-totp.js';

if (!process.env.SPIKE_DATABASE_URL) throw new Error('Use a disposable PostgreSQL database');
process.env.DATABASE_URL = process.env.SPIKE_DATABASE_URL;

const db = new PrismaService();
const factor = new StaffTotp(randomBytes(32));
const wrongKey = new StaffTotp(randomBytes(32));
const lifetime = { provisionalMs: 60_000, verifiedMs: 60_000 };
const staff = new StaffSessions(db, factor.verify.bind(factor), lifetime);
const wrongVerifier = new StaffSessions(db, wrongKey.verify.bind(wrongKey), lifetime);
const password = 'Staff factor fixture passphrase';
const ids = [];

async function fixture() {
  const email = `factor-${randomUUID()}@example.test`;
  const user = await db.user.create({
    data: {
      emailNormalized: email,
      passwordHash: await hashPassword(password),
      status: 'active',
      emailVerifiedAt: new Date(),
      staffProfile: { create: { displayName: 'Synthetic factor', status: 'active' } },
    },
  });
  ids.push(user.id);
  return { userId: user.id, email };
}

try {
  const account = await fixture();
  const otherAccount = await fixture();
  // The RFC's 8-digit vector for step 1 ends with 287082 when truncated to six digits.
  assert.equal(totpCode(Buffer.from('12345678901234567890'), 1n), '287082');
  const seed = randomBytes(20);
  const sealed = factor.seal(account.userId, seed);
  assert.notEqual(sealed, factor.seal(account.userId, seed));
  const credential = await db.mfaCredential.create({
    data: { userId: account.userId, encryptedSecret: sealed },
  });
  await db.mfaCredential.create({
    data: { userId: otherAccount.userId, encryptedSecret: sealed, verifiedAt: new Date() },
  });
  const [{ now }] = await db.$queryRaw`SELECT clock_timestamp() AS "now"`;
  const step = BigInt(Math.floor(now.valueOf() / 30_000));
  const code = totpCode(seed, step);
  const priorCode = totpCode(seed, step - 1n);
  const invalid = ['000000', '000001', '000002'].find((fixtureCode) => fixtureCode !== code && fixtureCode !== priorCode);
  const pending = await staff.begin(account.email, password);
  const foreignPending = await staff.begin(otherAccount.email, password);
  assert.ok(pending && foreignPending);
  assert.equal(await staff.complete(pending.token, code), null);
  await db.mfaCredential.update({ where: { id: credential.id }, data: { verifiedAt: new Date() } });

  assert.equal(await wrongVerifier.complete(pending.token, code), null);
  assert.equal(await staff.complete(foreignPending.token, code), null);
  assert.equal(await staff.complete(pending.token, invalid), null);

  const second = await staff.begin(account.email, password);
  assert.ok(second);
  const completed = await Promise.all([staff.complete(pending.token, code), staff.complete(second.token, code)]);
  assert.equal(completed.filter(Boolean).length, 1);
  assert.equal(await staff.resolve(pending.token), null);
  assert.equal((await db.mfaCredential.findUniqueOrThrow({ where: { id: credential.id } })).lastUsedStep, step);
  console.log('BL-015 factor: RFC vector, encrypted identity binding, unverified denial and concurrent TOTP replay passed');
} finally {
  try {
    await db.$transaction([
      db.session.deleteMany({ where: { userId: { in: ids } } }),
      db.mfaCredential.deleteMany({ where: { userId: { in: ids } } }),
      db.staffProfile.deleteMany({ where: { userId: { in: ids } } }),
      db.user.deleteMany({ where: { id: { in: ids } } }),
    ]);
  } finally {
    await db.onModuleDestroy();
  }
}
