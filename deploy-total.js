#!/usr/bin/env node
// Deploy Total Automático — Versão Simples
// Uso: node deploy-total.js

import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('🦁 DEPLOY TOTAL AUTOMÁTICO\n');

// 1. Instalar dependências
console.log('📦 Instalando dependências...');
execSync('npm install', { cwd: __dirname, stdio: 'inherit' });

// 2. Commit automático se houver mudanças
console.log('\n📝 Verificando mudanças...');
try {
  const status = execSync('git status --porcelain', { 
    cwd: __dirname, 
    encoding: 'utf8' 
  });
  
  if (status.trim()) {
    console.log('Mudanças detectadas:');
    console.log(status);
    execSync('git add .', { cwd: __dirname });
    execSync('git commit -m "chore: auto-deploy update"', { cwd: __dirname });
    execSync('git push origin main', { cwd: __dirname });
    console.log('✅ Push realizado');
  }
} catch (e) {
  console.log('Nenhuma mudança ou erro git (continuando...)');
}

// 3. Deploy no Vercel
console.log('\n🚀 Fazendo deploy...');
console.log(' Aguarde 2-5 minutos...\n');

try {
  execSync('vercel --prod --yes', { 
    cwd: __dirname,
    stdio: 'inherit' 
  });
  
  console.log('\n✅✅✅ DEPLOY CONCLUÍDO! ✅✅✅\n');
  
  console.log('🔗 URLs:');
  console.log('   https://open-trafego-lps.vercel.app');
  console.log('   https://open-trafego-lps.vercel.app/api/categories');
  console.log('   https://open-trafego-lps.vercel.app/test-pages/');
  
  console.log('\n📋 Para rodar migrations:');
  console.log('   vercel --prod');
  
} catch (e) {
  console.error('\n❌ Deploy falhou:', e.message);
  console.log('\nSoluções possíveis:');
  console.log('1. Faça login: vercel login');
  console.log('2. Configure NEONDB_URL no Vercel Dashboard');
  console.log('3. Tente: vercel --prod --yes');
  process.exit(1);
}
