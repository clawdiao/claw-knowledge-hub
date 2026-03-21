// Claw Auto-Learner — Knowledge Parser
// Lê todos os arquivos .md da knowledge-base e gera índice estruturado

import { readFileSync, readdirSync, statSync, mkdirSync, writeFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const KNOWLEDGE_BASE_DIR = join(__dirname, '../knowledge-base');
const OUTPUT_FILE = join(__dirname, 'knowledge-index.json');

console.log('🚀 Iniciando parsing da knowledge-base...\n');

function walkDir(dir, files = []) {
  try {
    const entries = readdirSync(dir);
    for (const entry of entries) {
      const fullPath = join(dir, entry);
      const stat = statSync(fullPath);
      if (stat.isDirectory()) {
        walkDir(fullPath, files);
      } else if (entry.endsWith('.md')) {
        files.push(fullPath);
      }
    }
  } catch (err) {
    console.warn(`⚠️ Could not read directory: ${dir}`, err.message);
  }
  return files;
}

function extractTitle(content) {
  const match = content.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : 'Sem título';
}

function extractCategoryFromPath(filepath) {
  // Ex: knowledge-base/marketing/seo-2025.md
  const parts = filepath.split(/[\\/]/); // suporta Windows e Unix
  const idx = parts.indexOf('knowledge-base');
  if (idx >= 0 && parts.length > idx + 1) {
    return parts[idx + 1];
  }
  return 'geral';
}

function chunkText(text, maxChunkSize = 1000) {
  const paragraphs = text.split('\n\n');
  const chunks = [];
  let currentChunk = '';

  for (const para of paragraphs) {
    if ((currentChunk + '\n\n' + para).length > maxChunkSize && currentChunk.length > 0) {
      chunks.push(currentChunk.trim());
      currentChunk = para;
    } else {
      currentChunk += (currentChunk ? '\n\n' : '') + para;
    }
  }
  if (currentChunk.length > 0) {
    chunks.push(currentChunk.trim());
  }

  return chunks;
}

function parseMarkdown(filepath) {
  try {
    const content = readFileSync(filepath, 'utf8');
    const title = extractTitle(content);
    const category = extractCategoryFromPath(filepath);
    const chunks = chunkText(content);

    // Extrair bullet points (conceitos-chave)
    const bulletPoints = [];
    const bulletRegex = /^[-*]\s+(.+)$/gm;
    let match;
    while ((match = bulletRegex.exec(content)) !== null) {
      bulletPoints.push(match[1].trim());
    }

    // Extrair blocos de código
    const codeBlocks = [];
    const codeRegex = /```(\w+)?\n([\s\S]*?)```/g;
    while ((match = codeRegex.exec(content)) !== null) {
      codeBlocks.push({
        language: match[1] || 'text',
        code: match[2].trim()
      });
    }

    // Estatísticas
    const wordCount = content.split(/\s+/).filter(w => w.length > 0).length;

    return {
      filepath: filepath.replace(/.*knowledge-base/, 'knowledge-base'),
      title,
      category,
      wordCount,
      bulletPoints: bulletPoints.slice(0, 20), // limitar
      codeBlocks: codeBlocks.slice(0, 10), // limitar
      chunks: chunks.map((chunk, idx) => ({
        id: `${category}-${title.toLowerCase().replace(/\s+/g, '-')}-${idx}`,
        content: chunk,
        index: idx,
        wordCount: chunk.split(/\s+/).filter(w => w.length > 0).length
      }))
    };
  } catch (err) {
    console.error(`❌ Error parsing ${filepath}:`, err.message);
    return null;
  }
}

// Main
const files = walkDir(KNOWLEDGE_BASE_DIR);
console.log(`📁 Found ${files.length} markdown files`);

const knowledge = files
  .map(file => parseMarkdown(file))
  .filter(Boolean)
  .sort((a, b) => a.category.localeCompare(b.category));

// Estatísticas gerais
const totalWords = knowledge.reduce((sum, k) => sum + k.wordCount, 0);
const totalChunks = knowledge.reduce((sum, k) => sum + k.chunks.length, 0);

console.log(`\n📊 Parsing Complete:`);
console.log(`   Categories: ${new Set(knowledge.map(k => k.category)).size}`);
console.log(`   Resources: ${knowledge.length}`);
console.log(`   Total palavras: ${totalWords.toLocaleString()}`);
console.log(`   Total chunks: ${totalChunks}`);
console.log(`   Média palavras/recurso: ${Math.round(totalWords / knowledge.length)}`);

// Salvar índice
writeFileSync(OUTPUT_FILE, JSON.stringify(knowledge, null, 2));
console.log(`\n✅ Índice salvo em: ${OUTPUT_FILE}`);

// Export knowledge summary
const categories = {};
knowledge.forEach(k => {
  if (!categories[k.category]) categories[k.category] = { count: 0, words: 0 };
  categories[k.category].count++;
  categories[k.category].words += k.wordCount;
});

console.log('\n📈 Por categoria:');
Object.entries(categories)
  .sort((a, b) => b[1].count - a[1].count)
  .forEach(([cat, stats]) => {
    console.log(`   ${cat}: ${stats.count} recursos, ${stats.words.toLocaleString()} palavras`);
  });
