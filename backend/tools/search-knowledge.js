// Knowledge Search — busca simples por palavras-chave
// Usa o índice gerado para encontrar recursos relevantes

import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const INDEX_FILE = path.join(__dirname, 'knowledge-index.json');

// Carregar índice
const index = JSON.parse(readFileSync(INDEX_FILE, 'utf8'));

function search(query, limit = 5) {
  const terms = query.toLowerCase().split(/\s+/).filter(t => t.length > 2);
  const scored = [];

  for (const resource of index.resources) {
    let score = 0;
    const text = (resource.title + ' ' + resource.category).toLowerCase();

    // Match exato no título ou categoria
    if (text.includes(query.toLowerCase())) {
      score += 10;
    }

    // Match em palavras
    for (const term of terms) {
      if (text.includes(term)) {
        score += 3;
      }
    }

    // Bonus por categoria relevante
    const categoryBonus = ['programming', 'marketing', 'ai-ml', 'security'];
    if (categoryBonus.includes(resource.category)) {
      score += 1;
    }

    if (score > 0) {
      scored.push({ resource, score });
    }
  }

  // Ordenar por score
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(s => s.resource);
}

// CLI usage
if (process.argv[2]) {
  const query = process.argv[2];
  const results = search(query);
  console.log(`\n🔍 Results for "${query}":\n`);
  results.forEach((r, i) => {
    console.log(`${i + 1}. [${r.category}] ${r.title} (${r.words} palavras)`);
  });
  console.log(`\nTotal encontrados: ${results.length}\n`);
} else {
  console.log('Uso: node search-knowledge.js "sua busca"');
}

export { search };
