import { Pool } from 'pg';
import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const pool = new Pool({
  connectionString: process.env.NEONDB_URL || process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false, sslmode: 'require' } : false,
});

async function runMigrations() {
  console.log('🚀 Executando migrações do Claw Knowledge Hub...\n');

  try {
    const schemaFile = readFileSync(path.join(__dirname, 'create-schema.sql'), 'utf8');

    await pool.query('BEGIN');

    const commands = schemaFile
      .split(';')
      .map(cmd => cmd.trim())
      .filter(cmd => cmd.length > 0 && !cmd.startsWith('--'));

    for (const cmd of commands) {
      try {
        await pool.query(cmd + ';');
      } catch (err) {
        console.warn('⚠️ Comando ignorado (pode já existir):', err.message);
      }
    }

    await pool.query('COMMIT');
    console.log('✅ Migrações executadas com sucesso!');

    const tables = await pool.query(`
      SELECT table_name FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    console.log('\n📊 Tabelas criadas:');
    tables.rows.forEach(row => console.log(`   - ${row.table_name}`));

  } catch (err) {
    console.error('❌ Erro nas migrações:', err);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

runMigrations();
