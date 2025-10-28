import pg from 'pg';

const {
  PGHOST = 'db',
  PGPORT = 5432,
  PGDATABASE = 'blogdb',
  PGUSER = 'bloguser',
  PGPASSWORD = 'blogpass'
} = process.env;

export const pool = new pg.Pool({
  host: PGHOST,
  port: Number(PGPORT),
  database: PGDATABASE,
  user: PGUSER,
  password: PGPASSWORD
});

export async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS posts (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);
}
