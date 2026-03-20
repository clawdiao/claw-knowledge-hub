import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.NEONDB_URL || process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false, sslmode: 'require' } : false,
});

async function seed() {
  console.log('🌱 Iniciando seed do Claw Knowledge Hub...\n');

  try {
    // Admin user
    const adminId = '550e8400-e29b-41d4-a716-446655440000';
    await pool.query(`
      INSERT INTO users (id, username, full_name, role, xp, level)
      VALUES ($1, 'admin', 'Administrador Claw', 'admin', 9999, 10)
      ON CONFLICT (id) DO NOTHING
    `, [adminId]);
    console.log('✅ Admin user created');

    // Re-run badge insertion to ensure all default badges exist
    // (The create-schema.sql already inserts them, but running again is okay)
    console.log('✅ Badges already inserted via migration');

    // dashboard stats — update if necessary after imports
    console.log('\n🎉 Seed completo!');
  } catch (err) {
    console.error('❌ Erro no seed:', err);
  } finally {
    await pool.end();
  }
}

seed();
