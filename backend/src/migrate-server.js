// Migrations Runner — Pode ser executado via `vercel run migrate`
// Ou chamado como função serverless uma vez

import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Client } from 'pg';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function runMigrations() {
  console.log('🦁 Running database migrations...\n');

  const dbUrl = process.env.NEONDB_URL || process.env.DATABASE_URL;
  if (!dbUrl) {
    console.error('❌ NEONDB_URL or DATABASE_URL not set');
    process.exit(1);
  }

  const client = new Client({ connectionString: dbUrl });
  await client.connect();
  console.log('✅ Connected to database');

  try {
    const sqlPath = path.join(__dirname, '../migrations/create-schema.sql');
    const sql = readFileSync(sqlPath, 'utf8');

    // Split by semicolon to run multiple statements
    const statements = sql.split(';').filter(s => s.trim());

    for (const stmt of statements) {
      if (stmt.trim()) {
        try {
          await client.query(stmt + ';');
          console.log('   ✓ Executed:', stmt.substring(0, 50) + '...');
        } catch (e) {
          // Ignore "already exists" errors
          if (!e.message.includes('already exists')) {
            throw e;
          }
          console.log('   ⚠️  Already exists:', stmt.substring(0, 50) + '...');
        }
      }
    }

    console.log('\n✅ Migrations completed successfully!\n');
    console.log('Database schema includes:');
    console.log('  - categories (20 pre-loaded)');
    console.log('  - resources');
    console.log('  - user_progress');
    console.log('  - badges');
    console.log('  - discussions');
    console.log('  - calendar_events');
    console.log('  - users');
    console.log('  - ...and more\n');

    await client.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    await client.end();
    process.exit(1);
  }
}

runMigrations();
