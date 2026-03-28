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

const initDb = async () => {
  const client = await pool.connect();

  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS contacts (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT,
        message TEXT,
        request_type TEXT DEFAULT 'consulta',
        event_type TEXT,
        event_date TEXT,
        guest_count INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('Tabla de contactos verificada/creada en PostgreSQL');
  } finally {
    client.release();
  }
};

module.exports = {
  initDb,
  query: (text, params = []) => pool.query(text, params),
  pool,
};
