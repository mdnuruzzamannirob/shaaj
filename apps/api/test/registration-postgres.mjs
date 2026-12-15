import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { Registration } from '../dist/identity/registration.js';
import { PrismaService } from '../dist/prisma.service.js';

if (!process.env.SPIKE_DATABASE_URL) throw new Error('Use a disposable PostgreSQL database');
process.env.DATABASE_URL = process.env.SPIKE_DATABASE_URL;

const db = new PrismaService();
const run = randomUUID();
const input = {
  email: `registration-${run}@example.test`,
  password: 'A synthetic fixture passphrase',
  fullName: 'সায়মা রহমান',
  phone: '+8801712345678',
};
const observed = [];
const registration = new Registration(db, async (_tx, proof) => {
  observed.push(proof);
}, 60_000);
const digest = (token) => createHash('sha256').update(token).digest('hex');

try {
  const acknowledgements = await Promise.all([
    registration.register(input),
    registration.register({ ...input, email: input.email.toUpperCase() }),
  ]);
  assert.deepEqual(acknowledgements, [
    { status: 'verification_required' },
    { status: 'verification_required' },
  ]);
  assert.equal(observed.length, 1);
  const [proof] = observed;
  const user = await db.user.findUniqueOrThrow({
    where: { emailNormalized: input.email },
    include: { customer: true, tokens: true },
  });
  assert.equal(user.emailVerifiedAt, null);
  assert.match(user.passwordHash, /^\$argon2id\$v=19\$/);
  assert.equal(user.customer?.fullName, input.fullName.normalize("NFC"));
  assert.equal(user.customer?.phone, '01712345678');
  assert.equal(user.tokens.length, 1);
  assert.equal(user.tokens[0].tokenHash, digest(proof.token));

  const enqueueUnavailable = new Registration(db, async () => {
    throw new Error('intent store unavailable');
  }, 60_000);
  await assert.rejects(enqueueUnavailable.resend(input.email), /intent store unavailable/);
  assert.equal((await db.authToken.findUniqueOrThrow({
    where: { tokenHash: digest(proof.token) },
  })).consumedAt, null);
  assert.deepEqual(await registration.resend('absent@example.test'), acknowledgements[0]);
  assert.equal(observed.length, 1);

  assert.deepEqual(await registration.resend(input.email.toUpperCase()), acknowledgements[0]);
  assert.equal(observed.length, 2);
  const [, replacement] = observed;
  assert.equal(await registration.verifyEmail(proof.token), false);

  const wrong = 'e'.repeat(43);
  const expired = 'f'.repeat(43);
  await db.authToken.createMany({
    data: [
      { userId: user.id, purpose: 'password_reset', tokenHash: digest(wrong), expiresAt: new Date(Date.now() + 60_000) },
      { userId: user.id, purpose: 'verify_email', tokenHash: digest(expired), expiresAt: new Date(Date.now() - 1_000) },
    ],
  });
  assert.equal(await registration.verifyEmail(wrong), false);
  assert.equal(await registration.verifyEmail(expired), false);
  const races = await Promise.all([
    registration.verifyEmail(replacement.token),
    registration.verifyEmail(replacement.token),
  ]);
  assert.equal(races.filter(Boolean).length, 1);
  const verified = await db.user.findUniqueOrThrow({ where: { id: user.id } });
  assert.equal(verified.status, 'active');
  assert.ok(verified.emailVerifiedAt);
  assert.equal(await registration.verifyEmail(replacement.token), false);
  assert.deepEqual(await registration.resend(input.email), acknowledgements[0]);
  assert.equal(observed.length, 2);

  const rollbackEmail = `registration-failed-${run}@example.test`;
  await assert.rejects(enqueueUnavailable.register({ ...input, email: rollbackEmail }), /intent store unavailable/);
  assert.equal(await db.user.findUnique({ where: { emailNormalized: rollbackEmail } }), null);
  await assert.rejects(registration.register({ ...input, password: 'too short' }), /Invalid registration input/);
  console.log('BL-011 core: concurrent email uniqueness, proof digest, resend rotation, expiry/purpose, replay and enqueue rollback passed');
} finally {
  const ids = (
    await db.user.findMany({
      where: { emailNormalized: { in: [input.email, `registration-failed-${run}@example.test`] } },
      select: { id: true },
    })
  ).map(({ id }) => id);
  try {
    await db.$transaction([
      db.authToken.deleteMany({ where: { userId: { in: ids } } }),
      db.customer.deleteMany({ where: { userId: { in: ids } } }),
      db.user.deleteMany({ where: { id: { in: ids } } }),
    ]);
  } finally {
    await db.onModuleDestroy();
  }
}
