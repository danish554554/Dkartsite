import 'dotenv/config';
import pg from 'pg';

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function check() {
  const client = await pool.connect();
  try {
    const res = await client.query('SELECT id, slug, title FROM products ORDER BY id');
    console.log('=== CURRENT PRODUCT TITLES ===');
    for (const p of res.rows) {
      console.log(`ID: ${p.id} | Length: ${p.title.length} | Slug: ${p.slug}`);
      console.log(`Title: "${p.title}"\n`);
    }
  } finally {
    client.release();
    await pool.end();
  }
}

check().catch(console.error);
