import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import pg from 'pg';

const connectionString = process.env.SPIKE_DATABASE_URL;
if (!connectionString) throw new Error('Use a disposable PostgreSQL database');
const db = new pg.Client({ connectionString });
const requester = randomUUID();
const approver = randomUUID();
const missing = randomUUID();
const target = randomUUID();

await db.connect();
try {
  await db.query('BEGIN');
  await db.query(
    `INSERT INTO users (id,email_normalized,password_hash,status)
     VALUES ($1,$3,'synthetic','active'),($2,$4,'synthetic','active')`,
    [requester, approver, requester + '@example.test', approver + '@example.test'],
  );
  const { rows: [pending] } = await db.query(
    `INSERT INTO privileged_approvals(requested_by,action,target_id,status)
     VALUES ($1,'fixture-only',$2,'pending') RETURNING id`,
    [requester, target],
  );

  await db.query('SAVEPOINT self_approval');
  await assert.rejects(
    db.query("UPDATE privileged_approvals SET approved_by=$1,status='approved' WHERE id=$2", [requester, pending.id]),
    { code: '23514', constraint: 'privileged_approvals_separate_actor' },
  );
  await db.query('ROLLBACK TO SAVEPOINT self_approval');

  await db.query('SAVEPOINT missing_approval');
  await assert.rejects(
    db.query("UPDATE privileged_approvals SET status='approved' WHERE id=$1", [pending.id]),
    { code: '23514', constraint: 'privileged_approvals_approved_actor_required' },
  );
  await db.query('ROLLBACK TO SAVEPOINT missing_approval');

  await db.query('SAVEPOINT missing_actor');
  await assert.rejects(
    db.query("UPDATE privileged_approvals SET approved_by=$1,status='approved' WHERE id=$2", [missing, pending.id]),
    { code: '23503' },
  );
  await db.query('ROLLBACK TO SAVEPOINT missing_actor');

  const { rows: [saved] } = await db.query(
    "UPDATE privileged_approvals SET approved_by=$1,status='approved' WHERE id=$2 RETURNING action,target_id,requested_by,approved_by",
    [approver, pending.id],
  );
  assert.deepEqual(saved, { action: 'fixture-only', target_id: target, requested_by: requester, approved_by: approver });
  assert.equal((await db.query('SELECT 1 FROM user_roles WHERE user_id IN ($1,$2)', [requester, approver])).rowCount, 0);
  console.log('BL-017 storage: attributed approval record, self-approval rejection and no synthetic role grant passed');
} finally {
  try {
    await db.query('ROLLBACK');
  } finally {
    await db.end();
  }
}
