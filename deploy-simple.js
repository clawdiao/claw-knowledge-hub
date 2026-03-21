#!/usr/bin/env node
// Deploy Total (Sem Interação) — Usa Vercel API + NeonDB
// Requer: NEON_API_KEY (já temos) e opcionalmente VERCEL_TOKEN

import { execSync } from 'child_process';
import fetch from 'node-fetch';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('🦁 DEPLOY TOTAL AUTOMÁTICO (SEM INTERAÇÃO)\n');

// ============================================
// 1. NEONDB - Connection String
// ============================================

console.log('🗄️  NeonDB Setup:');
let neonDbUrl = null;

// Verificar se já temos no .env.local
const envPath = path.join(__dirname, '.env.local');
if (existsSync(envPath)) {
  const env = readFileSync(envPath, 'utf8');
  const match = env.match(/NEONDB_URL=(.+)/);
  if (match) {
    neonDbUrl = match[1].trim();
    console.log('   ✅ NEONDB_URL encontrada no .env.local');
  }
}

// Se não tiver, tentar obter via API (pode não funcionar)
if (!neonDbUrl) {
  console.log('   ⚠️  NEONDB_URL não configurada. Será necessário configurar manualmente no Vercel.');
  console.log('   Projeto NeonDB "claw-knowledge-hub" já foi criado?\n');
  
  // Verificar se existe connection string no .env.example
  const examplePath = path.join(__dirname, '.env.example');
  if (existsSync(examplePath)) {
    const example = readFileSync(examplePath, 'utf8');
    const dbMatch = example.match(/NEONDB_URL=(.+)/);
    if (dbMatch && !dbMatch[1].includes('your-neon-db')) {
      neonDbUrl = dbMatch[1].trim();
      console.log('   ✅ NEONDB_URL obtida do .env.example');
    }
  }
}

// ============================================
// 2. PREPARAR REPOSITÓRIO
// ============================================

console.log('\n📦 Preparando repositório...');

// Instalar dependências
console.log('   • Instalando dependências...');
execSync('npm install', { cwd: __dirname, stdio: 'inherit' });

// Atualizar índice
console.log('   • Atualizando knowledge index...');
execSync('node backend/tools/build-index.js', { cwd: __dirname, stdio: 'inherit' });

// Commit e push
console.log('   • Commitando mudanças...');
try {
  execSync('git add .', { cwd: __dirname });
  execSync('git commit -m "chore: prepare for deployment"', { cwd: __dirname });
  execSync('git push origin main', { cwd: __dirname });
  console.log('   ✅ Push realizado');
} catch (e) {
  console.log('   ⚠️  Nenhuma mudança para commit ou erro git');
}

// ============================================
// 3. VERCEL - Obter Token
// ============================================

console.log('\n🔐 Vercel Authentication:');

let vercelToken = null;

// Tentar obter token de várias fontes
const possibleSources = [
  process.env.VERCEL_TOKEN,
  process.env.NEXT_PUBLIC_VERCEL_TOKEN,
];

for (const source of possibleSources) {
  if (source) {
    vercelToken = source;
    console.log('   ✅ VERCEL_TOKEN encontrado nas variáveis de ambiente');
    break;
  }
}

// Se não encontrou, pedir
if (!vercelToken) {
  console.log('   ⚠️  VERCEL_TOKEN não configurado.');
  console.log('\n   Para deploy automático sem interação, crie um Personal Access Token:');
  console.log('   1. Vá em https://vercel.com/account/tokens');
  console.log('   2. Clique "Create Token"');
  console.log('   3. Nome: "claw-knowledge-hub-deploy"');
  console.log('   4. Copie o token e cole abaixo:\n');
  
  // Ler da entrada
  const token = require('fs').readFileSync(0, 'utf-8').trim();
  // Nota: isso não funciona bem em execução não-interativa, então vamos pular
  
  console.log('   ❌ Sem token não podemos fazer deploy automático.');
  console.log('   💡 Alternativa: configurar manualmente via Vercel Dashboard');
  console.log('\n   Passos manuais:');
  console.log('   1. Vá em https://vercel.com/new');
  console.log('   2. Importe clawdiao/claw-knowledge-hub');
  console.log('   3. Nome: open-trafego-lps');
  console.log('   4. Adicione NEONDB_URL (se tiver)');
  console.log('   5. Clique Deploy');
  console.log('   6. Rode migrations: vercel --prod\n');
  
  process.exit(1);
}

// ============================================
// 4. VERCEL - Configurar Projeto
// ============================================

console.log('\n⚙️  Configurando Vercel...');

const projectName = 'open-trafego-lps';

try {
  // Verificar se projeto existe
  console.log(`   • Verificando projeto "${projectName}"...`);
  const projectsList = execSync(`vercel projects ls --json`, { 
    encoding: 'utf8' 
  });
  
  const projects = JSON.parse(projectsList);
  const exists = projects.projects?.some(p => p.name === projectName);
  
  if (!exists) {
    console.log(`   • Criando projeto "${projectName}"...`);
    execSync(`vercel project create ${projectName} --yes`, { stdio: 'inherit' });
  } else {
    console.log(`   ✅ Projeto "${projectName}" existe`);
  }
  
  // Linkar
  try {
    execSync(`vercel link --yes --project ${projectName}`, { stdio: 'inherit' });
  } catch (e) {}
  
  // Configurar NEONDB_URL se tivermos
  if (neonDbUrl) {
    console.log('   • Configurando NEONDB_URL...');
    try {
      execSync(`vercel env add NEONDB_URL ${neonDbUrl} --production --yes`, { stdio: 'inherit' });
      console.log('   ✅ NEONDB_URL configurada');
    } catch (e) {
      console.log('   ⚠️  Erro ao configurar NEONDB_URL (pode já existir)');
    }
  }
  
} catch (e) {
  console.log(`   ⚠️  Erro na configuração Vercel: ${e.message}`);
}

// ============================================
// 5. DEPLOY
// ============================================

console.log('\n🚀 Iniciando deploy...');

try {
  // Pull config
  console.log('   • Pulling configuration...');
  execSync('vercel pull --yes --environment=production', { stdio: 'inherit' });
  
  // Build
  console.log('   • Building...');
  execSync('vercel build', { stdio: 'inherit' });
  
  // Deploy
  console.log('   • Deploying to production...');
  execSync('vercel --prod --yes', { stdio: 'inherit' });
  
  console.log('\n' + '='.repeat(60));
  console.log('✅✅✅ DEPLOY CONCLUÍDO! ✅✅✅');
  console.log('='.repeat(60) + '\n');
  
  const url = `https://${projectName}.vercel.app`;
  
  console.log('🔗 URLs:');
  console.log(`   • App: ${url}`);
  console.log(`   • API: ${url}/api/categories`);
  console.log(`   • Dashboard: ${url}/`);
  console.log(`   • Test Pages: ${url}/test-pages/\n`);
  
  console.log('📋 Próximo passo:');
  console.log('   vercel --prod');
  console.log('   (ou Dashboard → Functions → migrate-server → Execute)\n');
  
  if (!neonDbUrl) {
    console.log('⚠️  IMPORTANTE: Configure NEONDB_URL manualmente:');
    console.log('   1. Vercel Dashboard → Project Settings → Environment Variables');
    console.log('   2. Adicione NEONDB_URL com sua connection string do NeonDB\n');
  }
  
} catch (e) {
  console.error('\n❌ Deploy falhou:', e.message);
  process.exit(1);
}
