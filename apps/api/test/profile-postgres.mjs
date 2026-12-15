import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import pg from 'pg';
import { Registration } from '../dist/identity/registration.js';
import { CustomerSessions } from '../dist/identity/customer-session.js';
import { CustomerProfile } from '../dist/identity/customer-profile.js';
import { PrismaService } from '../dist/prisma.service.js';

const databaseUrl = process.env.SPIKE_DATABASE_URL;
if (!databaseUrl) throw new Error('Use a disposable PostgreSQL database');
process.env.DATABASE_URL = databaseUrl;
const db = new PrismaService();
const snapshots = new pg.Client({ connectionString: databaseUrl });
const sessions = new CustomerSessions(db, 60_000);
const profiles = new CustomerProfile(db);
const users = [];

async function fixture(label) {
  let proof;
  const registration = new Registration(db, async (_tx, event) => { proof = event.token; }, 60_000);
  const input = {
    email: `profile-${randomUUID()}@example.test`,
    password: 'Customer profile fixture secret',
    fullName: label,
    phone: '01712345678',
  };
  users.push(input.email);
  await registration.register(input);
  assert.equal(await registration.verifyEmail(proof), true);
  const login = await sessions.signIn(input.email, input.password);
  assert.ok(login);
  const data = await profiles.read(login.token);
  assert.ok(data);
  return { token: login.token, data };
}

try {
  const alice = await fixture('Alice fixture');
  const bob = await fixture('Bob fixture');
  assert.notEqual(alice.data.id, bob.data.id);
  assert.deepEqual(Object.keys(alice.data).sort((a, b) => a.localeCompare(b)), ['email', 'fullName', 'id', 'phone']);

  await snapshots.connect();
  await snapshots.query('CREATE TEMP TABLE order_snapshot (customer_id uuid, contact_name text, phone text)');
  await snapshots.query('INSERT INTO order_snapshot VALUES ($1,$2,$3)', [alice.data.id, alice.data.fullName, alice.data.phone]);

  await assert.rejects(profiles.update(alice.token, { customerId: bob.data.id, fullName: 'Other' }), /Unsupported profile field/);
  await assert.rejects(profiles.update(alice.token, { phone: 'invalid' }), /Invalid profile phone/);
  const next = await profiles.update(alice.token, { fullName: '  সায়মা রহমান  ', phone: '+8801812345678' });
  assert.equal(next.id, alice.data.id);
  assert.equal(next.fullName, 'সায়মা রহমান'.normalize('NFC'));
  assert.equal(next.phone, '01812345678');
  assert.deepEqual(await profiles.read(bob.token), bob.data);
  assert.deepEqual((await snapshots.query('SELECT * FROM order_snapshot')).rows, [{
    customer_id: alice.data.id, contact_name: alice.data.fullName, phone: alice.data.phone,
  }]);
  await sessions.signOut(alice.token);
  assert.equal(await profiles.read(alice.token), null);
  assert.equal(await profiles.update(alice.token, { fullName: 'Denied' }), null);
  console.log('BL-014 core: own profile projection, allowlist, foreign target denial, revocation and synthetic snapshot passed');
} finally {
  try {
    const identities = await db.user.findMany({ where: { emailNormalized: { in: users } }, select: { id: true } });
    const ids = identities.map(({ id }) => id);
    await db.$transaction([
      db.session.deleteMany({ where: { userId: { in: ids } } }),
      db.authToken.deleteMany({ where: { userId: { in: ids } } }),
      db.customer.deleteMany({ where: { userId: { in: ids } } }),
      db.user.deleteMany({ where: { id: { in: ids } } }),
    ]);
  } finally {
    await db.onModuleDestroy();
    await snapshots.end();
  }
}
