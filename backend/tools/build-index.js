import { readFileSync, readdirSync, statSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const KB = path.resolve(__dirname, '../../knowledge-base');
console.log('__dirname:', __dirname);
console.log('KB path:', KB);

function getAllMds(dir, list = []) {
  const entries = readdirSync(dir);
  for (const e of entries) {
    const p = path.join(dir, e);
    const s = statSync(p);
    if (s.isDirectory()) {
      getAllMds(p, list);
    } else if (e.endsWith('.md')) {
      list.push(p);
    }
  }
  return list;
}

const files = getAllMds(KB);
console.log(`Found ${files.length} markdown files`);

const resources = files.map(f => {
  const content = readFileSync(f, 'utf8');
  const titleMatch = content.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1] : path.basename(f);
  const category = path.dirname(f).split(/[\\/]/).pop();
  const words = content.split(/\s+/).length;
  return {
    category,
    title,
    words,
    path: f.replace(/.*knowledge-base/, 'knowledge-base')
  };
});

const totalWords = resources.reduce((s, r) => s + r.words, 0);
console.log(`Total palavras: ${totalWords.toLocaleString()}`);
console.log(`Categorias: ${new Set(resources.map(r => r.category)).size}`);

import { writeFileSync } from 'fs';
writeFileSync(path.join(__dirname, 'knowledge-index.json'), JSON.stringify({
  generated: new Date().toISOString(),
  totalResources: resources.length,
  totalWords,
  categories: resources.reduce((acc, r) => {
    if (!acc[r.category]) acc[r.category] = { count: 0, words: 0 };
    acc[r.category].count++;
    acc[r.category].words += r.words;
    return acc;
  }, {}),
  resources
}, null, 2));

console.log('✅ Índice gerado com sucesso!');
