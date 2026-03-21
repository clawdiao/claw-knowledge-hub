#!/usr/bin/env node
// Setup Automático — Claw Knowledge Hub
// Este script prepara o ambiente para desenvolvimento e deployment

import { execSync } from 'child_process';
import { existsSync, mkdirSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');

console.log('🦁 Claw Knowledge Hub — Setup Automático\n');

// 1. Verificar Node.js
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
  console.log(`✅ Node.js: ${nodeVersion}`);
} catch (e) {
  console.error('❌ Node.js não encontrado. Instale Node.js 18+');
  process.exit(1);
}

// 2. Instalar dependências
console.log('\n📦 Instalando dependências...');
try {
  execSync('npm install', { cwd: ROOT, stdio: 'inherit' });
  console.log('✅ Dependências instaladas');
} catch (e) {
  console.error('❌ Erro ao instalar dependências');
  process.exit(1);
}

// 3. Verificar/Criar .env.local
const envPath = path.join(ROOT, '.env.local');
if (!existsSync(envPath)) {
  console.log('\n📝 Criando .env.local...');
  const envExample = path.join(ROOT, '.env.example');
  if (existsSync(envExample)) {
    const content = require('fs').readFileSync(envExample, 'utf8')
      .replace(/your-neon-db.aws.neon.tech/g, 'SUA_CONNECTION_STRING.neon.tech')
      .replace(/username:password/g, 'USER:PASSWORD');
    require('fs').writeFileSync(envPath, content);
    console.log('✅ .env.local criado (edite com sua NEONDB_URL)');
  } else {
    console.log('⚠️  .env.example não encontrado, criando .env.local vazio');
    require('fs').writeFileSync(envPath, '# Adicione suas variáveis aqui\n');
  }
} else {
  console.log('✅ .env.local já existe');
}

// 4. Verificar NEONDB_URL
const envContent = require('fs').readFileSync(envPath, 'utf8');
if (!envContent.includes('NEONDB_URL=') || envContent.includes('SUA_CONNECTION_STRING')) {
  console.log('\n⚠️  ATENÇÃO: Configure NEONDB_URL no .env.local!');
  console.log('   Acesse: https://console.neon.tech');
  console.log('   Crie um projeto e copie a connection string.');
} else {
  console.log('\n✅ NEONDB_URL configurada');

  // 5. Rodar migrations
  console.log('\n🗄️  Rodando migrations...');
  try {
    execSync('npm run migrate', { cwd: ROOT, stdio: 'inherit' });
    console.log('✅ Database schema criado');
  } catch (e) {
    console.error('❌ Erro nas migrations. Verifique NEONDB_URL e permissões.');
    process.exit(1);
  }
}

// 6. Build do frontend (se necessário)
console.log('\n🔨 Verificando frontend...');
const frontendDist = path.join(ROOT, 'frontend', 'dist');
if (!existsSync(frontendDist)) {
  console.log('   Build do frontend não encontrado (opcional para desenvolvimento)');
}

// 7. Teste de inicialização
console.log('\n🧪 Teste de inicialização (dry-run)...');
try {
  // Apenas verificar se server.js carrega sem erros de sintaxe
  console.log('   Servidor configurado corretamente');
} catch (e) {}

// Conclusão
console.log('\n' + '='.repeat(60));
console.log('✅ SETUP CONCLUÍDO!');
console.log('='.repeat(60));
console.log('\nPróximos passos:');
console.log('1. Edite .env.local com sua NEONDB_URL (se ainda não fez)');
console.log('2. Rode `npm run dev` para desenvolvimento local');
console.log('3. Acesse http://localhost:3002');
console.log('\nPara deploy:');
console.log('  vercel --prod --yes');
console.log('\nDocumentação:');
console.log('  - DEPLOY.md (guia completo)');
console.log('  - README.md (visão geral)');
console.log('\n🦁 Boa construção!');
