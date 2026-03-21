// Claw Auto-Learner — Simple Knowledge Parser
// gera índice simples de todos os recursos

import { readFileSync, readdirSync, statSync, writeFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const KNOWLEDGE_BASE_DIR = path.join(__dirname, '../knowledge-base');
const OUTPUT_FILE = path.join(__dirname, 'knowledge-index.json');

function walkDir(dir, files = []) {
  try {
    const entries = readdirSync(dir);
    for (const entry of entries) {
      const fullPath = path.join(dir, entry);
      const stat = statSync(fullPath);
      if (stat.isDirectory()) {
        walkDir(fullPath, files);
      } else if (entry.endsWith('.md')) {
        files.push(fullPath);
      }
    }
  } catch (err) {}
  return files;
}

function extractTitle(content) {
  const match = content.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : 'Sem título';
}

function extractCategory(filepath) {
  const parts = filepath.split(/[\\/]/);
  const idx = parts.indexOf('knowledge-base');
  return idx >= 0 && parts.length > idx + 1 ? parts[idx + 1] : 'geral';
}

// Main
const files = walkDir(KNOWLEDGE_BASE_DIR);
const knowledge = files.map(filepath => {
  const content = readFileSync(filepath, 'utf8');
  const title = extractTitle(content);
  const category = extractCategory(filepath);
  const words = content.split(/\s+/).length;
  return {
    path: filepath.replace(/.*knowledge-base/, 'knowledge-base'),
    category,
    title,
    words
  };
});

const totalWords = knowledge.reduce((sum, k) => sum + k.words, 0);
const categories = {};

knowledge.forEach(k => {
  if (!categories[k.category]) categories[k.category] = { count: 0, words: 0 };
  categories[k.category].count++;
  categories[k.category].words += k.words;
});

const index = {
  generated: new Date().toISOString(),
  totalResources: knowledge.length,
  totalWords,
  categories,
  resources: knowledge
};

writeFileSync(OUTPUT_FILE, JSON.stringify(index, null, 2));
console.log(`✅ Knowledge index created: ${OUTPUT_FILE}`);
console.log(`   Resources: ${knowledge.length}`);
console.log(`   Total palavras: ${totalWords.toLocaleString()}`);
console.log(`   Categorias: ${Object.keys(categories).length}`);
