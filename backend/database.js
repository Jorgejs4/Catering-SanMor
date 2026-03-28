const { Pool } = require('pg');

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is required. Configure a PostgreSQL connection string before starting the backend.');
}

const ssl =
  process.env.PGSSLMODE === 'disable'
    ? false
    : { rejectUnauthorized: false };

const pool = new Pool({
  connectionString,
  ssl,
});

const init = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS contacts (
      id BIGSERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      message TEXT,
      request_type TEXT DEFAULT 'consulta',
      event_type TEXT,
      event_date TEXT,
      guest_count INTEGER,
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
    )
  `);
};

module.exports = {
  init,
  query: (text, params = []) => pool.query(text, params),
  pool,
};
