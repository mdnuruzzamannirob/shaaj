import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { Registration } from '../dist/identity/registration.js';
import { CustomerSessions } from '../dist/identity/customer-session.js';
import { PasswordLifecycle } from '../dist/identity/password-lifecycle.js';
import { PrismaService } from '../dist/prisma.service.js';

if (!process.env.SPIKE_DATABASE_URL) throw new Error('Use a disposable PostgreSQL database');
process.env.DATABASE_URL = process.env.SPIKE_DATABASE_URL;
const db = new PrismaService();
const input = {
  email: `password-${randomUUID()}@example.test`,
  password: 'Original fixture passphrase',
  fullName: 'Customer fixture',
  phone: '01712345678',
};
let emailProof;
const resetProofs = [];
const registration = new Registration(db, async (_tx, event) => { emailProof = event.token; }, 60_000);
const sessions = new CustomerSessions(db, 60_000);
const passwords = new PasswordLifecycle(db, async (_tx, event) => { resetProofs.push(event.token); }, 60_000);
const newPassword = 'Reset fixture passphrase';
const changedPassword = 'Changed fixture passphrase';

try {
  await registration.register(input);
  const hiddenResult = await passwords.request('never-registered@example.test');
  assert.deepEqual(await passwords.request(input.email), hiddenResult);
  assert.equal(resetProofs.length, 0);

  assert.equal(await passwords.reset(emailProof, newPassword), false);
  assert.equal(await registration.verifyEmail(emailProof), true);
  const beforeReset = await sessions.signIn(input.email, input.password);
  assert.ok(beforeReset);

  assert.deepEqual(await passwords.request(input.email.toUpperCase()), hiddenResult);
  const user = await db.user.findUniqueOrThrow({ where: { emailNormalized: input.email } });
  await db.authToken.updateMany({
    where: { userId: user.id, purpose: 'password_reset' },
    data: { expiresAt: new Date(0) },
  });
  assert.equal(await passwords.reset(resetProofs[0], newPassword), false);
  await passwords.request(input.email);
  await passwords.request(input.email);
  const result = await Promise.all([
    passwords.reset(resetProofs[1], newPassword),
    passwords.reset(resetProofs[1], newPassword),
  ]);
  assert.equal(result.filter(Boolean).length, 1);
  assert.equal(await passwords.reset(resetProofs[2], changedPassword), false);
  assert.equal(await sessions.resolve(beforeReset.token), null);
  assert.equal(await sessions.signIn(input.email, input.password), null);
  const afterReset = await sessions.signIn(input.email, newPassword);
  assert.ok(afterReset);
  assert.equal(await passwords.change(beforeReset.token, newPassword, changedPassword), false);
  assert.equal(await passwords.change(afterReset.token, input.password, changedPassword), false);
  assert.equal(await passwords.change(afterReset.token, newPassword, changedPassword), true);
  assert.equal(await sessions.resolve(afterReset.token), null);
  assert.ok(await sessions.signIn(input.email, changedPassword));
  console.log('BL-013 core: uniform recovery acknowledgement, expiry and purpose, racing replay and password-change revocation passed');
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
