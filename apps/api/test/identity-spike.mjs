import assert from 'node:assert/strict';
import { createHash, createHmac, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import pg from 'pg';

const connectionString = process.env.SPIKE_DATABASE_URL;
if (!connectionString) throw new Error('Set SPIKE_DATABASE_URL to a disposable PostgreSQL database');

const pool = new pg.Pool({ connectionString, statement_timeout: 5000 });
const schema = `"identity_spike_${randomUUID().replaceAll('-', '')}"`;
const hash = (token) => createHash('sha256').update(token).digest('hex');
const now = new Date('2026-12-15T12:00:00.000Z');
const before = new Date(now.valueOf() - 1);
const after = new Date(now.valueOf() + 60_000);

// RFC 6238 SHA-1 test mechanism for the spike. The credential is held only in memory.
function totp(secret, time) {
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(time.valueOf() / 30_000)));
  const digest = createHmac('sha1', secret).update(counter).digest();
  const offset = digest.at(-1) & 15;
  return String((digest.readUInt32BE(offset) & 0x7fffffff) % 1_000_000).padStart(6, '0');
}

function verifyTotp(secret, supplied, time) {
  if (!/^\d{6}$/.test(supplied)) return false;
  return timingSafeEqual(Buffer.from(supplied), Buffer.from(totp(secret, time)));
}

async function issue(audience, expiresAt, subject = randomUUID()) {
  const token = randomBytes(32).toString('base64url');
  await pool.query(`INSERT INTO ${schema}.sessions VALUES ($1,$2,$3,$4,NULL,NULL)`, [hash(token), subject, audience, expiresAt]);
  return token;
}

async function authorized(token, audience, scope = null) {
  const result = await pool.query(`
    SELECT 1 FROM ${schema}.sessions AS s
    WHERE s.digest=$1 AND s.audience=$2 AND s.expires_at>$3 AND s.revoked_at IS NULL
      AND ($2='customer' OR (s.mfa_at IS NOT NULL AND EXISTS (
        SELECT 1 FROM ${schema}.grants WHERE subject=s.subject AND scope=$4
      )))
  `, [hash(token), audience, now, scope]);
  return result.rowCount === 1;
}

async function enroll(subject, supplied, secret) {
  if (!verifyTotp(secret, supplied, before)) return false;
  const result = await pool.query(`
    INSERT INTO ${schema}.factors VALUES ($1,$2)
    ON CONFLICT (subject) DO NOTHING
  `, [subject, before]);
  return result.rowCount === 1;
}

async function elevate(provisional, supplied, secret) {
  if (!verifyTotp(secret, supplied, now)) return null;
  const elevated = randomBytes(32).toString('base64url');
  const result = await pool.query(`
    WITH retired AS (
      UPDATE ${schema}.sessions SET revoked_at=$1
      WHERE digest=$2 AND audience='staff' AND revoked_at IS NULL
        AND mfa_at IS NULL AND expires_at>$1
        AND EXISTS (SELECT 1 FROM ${schema}.factors WHERE factors.subject=sessions.subject)
      RETURNING subject, audience, expires_at
    )
    INSERT INTO ${schema}.sessions
    SELECT $3, subject, audience, expires_at, NULL, $1 FROM retired
  `, [now, hash(provisional), hash(elevated)]);
  return result.rowCount === 1 ? elevated : null;
}

const testSecret = Buffer.from('12345678901234567890');
assert.equal(totp(testSecret, new Date(59_000)), '287082');

try {
  await pool.query(`CREATE SCHEMA ${schema}`);
  await pool.query(`
    CREATE TABLE ${schema}.sessions (
      digest text PRIMARY KEY,
      subject uuid NOT NULL,
      audience text NOT NULL CHECK (audience IN ('customer','staff')),
      expires_at timestamptz NOT NULL,
      revoked_at timestamptz,
      mfa_at timestamptz
    );
    CREATE TABLE ${schema}.factors (subject uuid PRIMARY KEY, verified_at timestamptz NOT NULL);
    CREATE TABLE ${schema}.grants (
      subject uuid NOT NULL,
      scope text NOT NULL,
      PRIMARY KEY (subject, scope)
    );
  `);

  const customer = await issue('customer', after);
  assert.equal(await authorized(customer, 'customer'), true);
  assert.equal(await authorized(customer, 'staff', 'fixture:own'), false);
  assert.equal(await authorized(await issue('customer', before), 'customer'), false);
  await pool.query(`UPDATE ${schema}.sessions SET revoked_at=$1 WHERE digest=$2`, [now, hash(customer)]);
  assert.equal(await authorized(customer, 'customer'), false);

  const staffSubject = randomUUID();
  const provisional = await issue('staff', after, staffSubject);
  await pool.query(`INSERT INTO ${schema}.grants VALUES ($1,'fixture:own')`, [staffSubject]);
  assert.equal(await authorized(provisional, 'staff', 'fixture:own'), false);
  const valid = totp(testSecret, now);
  const invalid = valid === '000000' ? '000001' : '000000';
  assert.equal(await elevate(provisional, valid, testSecret), null);
  const enrollmentCode = totp(testSecret, before);
  const wrongEnrollmentCode = enrollmentCode === '000000' ? '000001' : '000000';
  assert.equal(await enroll(staffSubject, wrongEnrollmentCode, testSecret), false);
  assert.equal(await enroll(staffSubject, enrollmentCode, testSecret), true);
  assert.equal(await enroll(staffSubject, enrollmentCode, testSecret), false);
  assert.equal(await elevate(provisional, invalid, testSecret), null);
  const staff = await elevate(provisional, valid, testSecret);
  assert.ok(staff);
  assert.equal(await elevate(provisional, valid, testSecret), null);
  assert.equal(await authorized(provisional, 'staff', 'fixture:own'), false);
  assert.equal(await authorized(staff, 'staff', 'fixture:own'), true);
  assert.equal(await authorized(staff, 'staff', 'fixture:other'), false);
  assert.equal(await authorized(staff, 'staff', 'fixture:candidate'), false);
  assert.equal(await authorized(staff, 'customer'), false);
  await pool.query(`DELETE FROM ${schema}.grants WHERE subject=$1 AND scope='fixture:own'`, [staffSubject]);
  assert.equal(await authorized(staff, 'staff', 'fixture:own'), false);
  await pool.query(`UPDATE ${schema}.sessions SET revoked_at=$1 WHERE digest=$2`, [now, hash(staff)]);
  await pool.query(`INSERT INTO ${schema}.grants VALUES ($1,'fixture:own')`, [staffSubject]);
  assert.equal(await authorized(staff, 'staff', 'fixture:own'), false);
  console.log('SPIKE-006 mechanics: audience, expiry, revocation, factor verification and scoped grant checks passed');
} finally {
  try {
    await pool.query(`DROP SCHEMA IF EXISTS ${schema} CASCADE`);
  } finally {
    await pool.end();
  }
}
