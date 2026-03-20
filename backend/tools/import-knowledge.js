import { readdirSync, readFileSync, statSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Pool } from 'pg';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pool = new Pool({
  connectionString: process.env.NEONDB_URL || process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false, sslmode: 'require' } : false,
});

const KNOWLEDGE_BASE_PATH = path.join(__dirname, '..', '..', 'knowledge-base');

const TYPE_MAPPING = {
  '.md': 'article',
  '.html': 'article',
  '.txt': 'article',
  '.pdf': 'book',
  '.mp4': 'video',
  '.mp3': 'podcast',
  '.jpg': 'tool',
  '.png': 'tool'
};

const CATEGORY_MAP = {
  'programming': 'Programação',
  'marketing': 'Marketing',
  'sales': 'Vendas',
  'neural-tech': 'Técnicas Neurais',
  'ai-ml': 'Inteligência Artificial',
  'geopolicy': 'Geopolítica',
  'security': 'Segurança',
  'hacking': 'Invasão & Pentest',
  'future-tech': 'Tecnologias',
  'philosophy': 'Filosofia'
};

async function importKnowledge() {
  console.log('🔍 Varrendo knowledge-base...\n');

  const categories = await pool.query('SELECT id, name FROM categories');
  const catMap = {};
  categories.rows.forEach(c => catMap[c.name.toLowerCase()] = c.id);

  let totalImported = 0;

  for (const [dirName, categoryName] of Object.entries(CATEGORY_MAP)) {
    const categoryPath = path.join(KNOWLEDGE_BASE_PATH, dirName);
    if (!statSync(categoryPath).isDirectory()) continue;

    const categoryId = catMap[categoryName.toLowerCase()];
    if (!categoryId) {
      console.warn(`⚠️ Categoria não encontrada no banco: ${categoryName}`);
      continue;
    }

    const files = readdirSync(categoryPath);
    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      const type = TYPE_MAPPING[ext] || 'article';
      const filePath = path.join(categoryPath, file);
      const stats = statSync(filePath);

      if (!stats.isFile()) continue;

      const content = readFileSync(filePath, 'utf8');
      const title = path.basename(file, ext).replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
      const description = content.substring(0, 200) + '...';

      const difficulty = Math.max(1, Math.min(5, Math.floor(content.length / 2000) + 1));
      const duration = Math.max(10, Math.floor(content.length / 100));

      try {
        await pool.query(
          `INSERT INTO resources (title, description, category_id, type, content, difficulty, duration_minutes, author, source)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
           ON CONFLICT DO NOTHING`,
          [title, description, categoryId, type, content, difficulty, duration, 'Claw Knowledge Base', `knowledge-base/${dirName}/${file}`]
        );
        totalImported++;
        console.log(`   ✅ ${title} (${categoryName})`);
      } catch (err) {
        console.error(`   ❌ Erro importando ${title}:`, err.message);
      }
    }
  }

  console.log(`\n✅ Importação completa: ${totalImported} recursos importados.`);
  await pool.end();
}

importKnowledge().catch(console.error);
