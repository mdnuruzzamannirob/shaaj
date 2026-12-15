import assert from 'node:assert/strict';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { Registration } from '../dist/identity/registration.js';
import { CustomerSessions } from '../dist/identity/customer-session.js';
import { PrismaService } from '../dist/prisma.service.js';

if (!process.env.SPIKE_DATABASE_URL) throw new Error('Use a disposable PostgreSQL database');
process.env.DATABASE_URL = process.env.SPIKE_DATABASE_URL;
const hash = (value) => createHash('sha256').update(value).digest('hex');
const db = new PrismaService();
const input = {
  email: `session-${randomUUID()}@example.test`,
  password: 'A synthetic fixture passphrase',
  fullName: 'Test customer',
  phone: '01712345678',
};
let proof;
const registration = new Registration(db, async (_tx, event) => { proof = event.token; }, 60_000);
const sessions = new CustomerSessions(db, 60_000);

try {
  await registration.register(input);
  assert.equal(await sessions.signIn(input.email, input.password), null);
  assert.equal(await registration.verifyEmail(proof), true);
  assert.equal(await sessions.signIn('absent@example.test', input.password), null);
  assert.equal(await sessions.signIn(input.email, 'Correct length, wrong password'), null);
  const user = await db.user.findUniqueOrThrow({
    where: { emailNormalized: input.email },
    include: { customer: true },
  });
  const login = await sessions.signIn(input.email.toUpperCase(), input.password);
  assert.ok(login);
  assert.deepEqual(await sessions.resolve(login.token), { userId: user.id, customerId: user.customer.id });
  const stored = await db.session.findUniqueOrThrow({ where: { tokenHash: hash(login.token) } });
  assert.equal(stored.audience, 'customer');
  assert.notEqual(stored.tokenHash, login.token);

  await sessions.signOut(login.token);
  assert.equal(await sessions.resolve(login.token), null);
  await sessions.signOut(login.token);

  const staff = randomBytes(32).toString('base64url');
  await db.session.create({ data: {
    userId: user.id, audience: 'staff', tokenHash: hash(staff), expiresAt: new Date(Date.now() + 60_000),
  } });
  assert.equal(await sessions.resolve(staff), null);
  await sessions.signOut(staff);
  assert.equal((await db.session.findUniqueOrThrow({ where: { tokenHash: hash(staff) } })).revokedAt, null);

  const expired = await sessions.signIn(input.email, input.password);
  assert.ok(expired);
  await db.session.update({ where: { tokenHash: hash(expired.token) }, data: { expiresAt: new Date(0) } });
  assert.equal(await sessions.resolve(expired.token), null);

  const suspended = await sessions.signIn(input.email, input.password);
  assert.ok(suspended);
  await db.user.update({ where: { id: user.id }, data: { status: 'disabled' } });
  assert.equal(await sessions.resolve(suspended.token), null);
  assert.equal(await sessions.signIn(input.email, input.password), null);
  console.log('BL-012 core: login, unknown/wrong credentials, unverified and disabled denial, logout, expiry and audience isolation passed');
} finally {
  const user = await db.user.findUnique({ where: { emailNormalized: input.email } });
  try {
    if (user) await db.$transaction([
      db.session.deleteMany({ where: { userId: user.id } }),
      db.authToken.deleteMany({ where: { userId: user.id } }),
      db.customer.deleteMany({ where: { userId: user.id } }),
      db.user.delete({ where: { id: user.id } }),
    ]);
  } finally {
    await db.onModuleDestroy();
  }
}
