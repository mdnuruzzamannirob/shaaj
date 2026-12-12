import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import pg from 'pg';

const connectionString = process.env.SPIKE_DATABASE_URL;

if (!connectionString) {
  throw new Error(
    'SPIKE_DATABASE_URL must point to a disposable PostgreSQL database',
  );
}

const schema = `spike_${randomUUID().replaceAll('-', '')}`;
const pool = new pg.Pool({ connectionString, max: 4 });

async function reserve(client, requestId) {
  await client.query('BEGIN');
  try {
    const result = await client.query(
      `UPDATE "${schema}".stock SET reserved = reserved + 1
       WHERE id = 1 AND reserved < on_hand RETURNING reserved`,
    );
    if (result.rowCount === 0) {
      await client.query('ROLLBACK');
      return 'unavailable';
    }
    await client.query(
      `INSERT INTO "${schema}".reservations (request_id) VALUES ($1)`,
      [requestId],
    );
    await client.query('COMMIT');
    return 'reserved';
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  }
}

async function main() {
  await pool.query(`CREATE SCHEMA "${schema}"`);
  try {
    await pool.query(`CREATE TABLE "${schema}".stock (
      id integer PRIMARY KEY, on_hand integer NOT NULL CHECK (on_hand >= 0),
      reserved integer NOT NULL CHECK (reserved >= 0 AND reserved <= on_hand)
    )`);
    await pool.query(
      `CREATE TABLE "${schema}".reservations (request_id text PRIMARY KEY)`,
    );
    await pool.query(
      `CREATE TABLE "${schema}".orders (id integer PRIMARY KEY)`,
    );
    await pool.query(`INSERT INTO "${schema}".stock VALUES (1, 1, 0)`);

    const first = await pool.connect();
    const second = await pool.connect();
    try {
      await first.query('BEGIN');
      const firstUpdate = await first.query(
        `UPDATE "${schema}".stock SET reserved = reserved + 1
         WHERE id = 1 AND reserved < on_hand RETURNING reserved`,
      );
      assert.equal(firstUpdate.rowCount, 1);

      const secondReservation = reserve(second, 'request-b');
      await new Promise((resolve) => setTimeout(resolve, 100));
      await first.query(
        `INSERT INTO "${schema}".reservations VALUES ('request-a')`,
      );
      await first.query('COMMIT');
      assert.equal(await secondReservation, 'unavailable');

      const balance = await pool.query(
        `SELECT on_hand, reserved FROM "${schema}".stock WHERE id = 1`,
      );
      const reservationCount = await pool.query(
        `SELECT count(*)::int AS count FROM "${schema}".reservations`,
      );
      assert.deepEqual(balance.rows[0], { on_hand: 1, reserved: 1 });
      assert.equal(reservationCount.rows[0].count, 1);
      console.log(
        'SPIKE-002 PASS: overlapping transactions allowed one last-unit reservation',
      );

      await first.query('BEGIN');
      await first.query(`INSERT INTO "${schema}".orders VALUES (1)`);
      await first.query(
        `INSERT INTO "${schema}".reservations VALUES ('rollback-probe')`,
      );
      await assert.rejects(
        first.query(
          `INSERT INTO "${schema}".reservations VALUES ('request-a')`,
        ),
      );
      await first.query('ROLLBACK');
      const rollbackState = await pool.query(`
        SELECT (SELECT count(*)::int FROM "${schema}".orders) AS orders,
               (SELECT count(*)::int FROM "${schema}".reservations) AS reservations
      `);
      assert.deepEqual(rollbackState.rows[0], { orders: 0, reservations: 1 });
      console.log(
        'SPIKE-003 PASS: injected failure rolled back all writes in the shared transaction',
      );
    } finally {
      first.release();
      second.release();
    }
  } finally {
    await pool.query(`DROP SCHEMA "${schema}" CASCADE`);
  }
}

try {
  await main();
} finally {
  await pool.end();
}
