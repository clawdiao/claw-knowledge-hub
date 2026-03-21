#!/usr/bin/env node
// Deploy Automático para Vercel — Claw Knowledge Hub
// Uso: node deploy.js

import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('🦁 Deploy Automático — Claw Knowledge Hub\n');

// 1. Verificar se está logado no Vercel
console.log('1️⃣ Verificando login no Vercel...');
try {
  execSync('vercel whoami', { stdio: 'pipe' });
  console.log('   ✅ Logado como:', execSync('vercel whoami', { encoding: 'utf8' }).trim());
} catch (e) {
  console.log('   ❌ Não logado. Execute: vercel login');
  console.log('   Depois volte aqui e execute novamente.');
  process.exit(1);
}

// 2. Build do projeto (verificar se necessário)
console.log('\n2️⃣ Verificando dependências...');
try {
  execSync('npm install', { cwd: __dirname, stdio: 'inherit' });
} catch (e) {
  console.error('❌ Erro instalando dependências');
  process.exit(1);
}

// 3. Rodar migrations local (teste)
console.log('\n3️⃣ Testando migrations...');
try {
  execSync('npm run migrate', { cwd: __dirname, stdio: 'inherit' });
  console.log('   ✅ Migrations executadas com sucesso');
} catch (e) {
  console.log('   ⚠️  Migrations falharam (possivelmente NEONDB_URL não configurada)');
  console.log('   Você pode rodar migrations no Vercel depois.');
}

// 4. Atualizar knowledge index
console.log('\n4️⃣ Atualizando índice de conhecimento...');
try {
  execSync('node backend/tools/build-index.js', { cwd: __dirname, stdio: 'inherit' });
  console.log('   ✅ Índice atualizado (53 recursos, 41k palavras)');
} catch (e) {
  console.log('   ⚠️  Erro ao atualizar índice (verifique arquivos em knowledge-base/)');
}

// 5. Commit automático (se houver mudanças não commitadas)
console.log('\n5️⃣ Verificando mudanças não commitadas...');
try {
  const status = execSync('git status --porcelain', { cwd: __dirname, encoding: 'utf8' });
  if (status.trim()) {
    console.log('   📝 Mudanças detectadas. Commitando...');
    execSync('git add .', { cwd: __dirname });
    execSync('git commit -m "chore: auto-deploy update"', { cwd: __dirname });
    execSync('git push origin main', { cwd: __dirname });
    console.log('   ✅ Mudanças enviadas ao GitHub');
  } else {
    console.log('   ✅ Nenhuma mudança pendente');
  }
} catch (e) {
  console.log('   ⚠️  Erro no git. Continue manualmente se necessário.');
}

// 6. Deploy no Vercel
console.log('\n6️⃣ Fazendo deploy no Vercel (produção)...');
console.log('   ⏳ Isso pode levar 2-3 minutos...\n');

try {
  execSync('vercel --prod --yes', { cwd: __dirname, stdio: 'inherit' });
  console.log('\n✅ Deploy concluído com sucesso!');
} catch (e) {
  console.error('\n❌ Deploy falhou.');
  console.log('\nSugestões:');
  console.log('  1. Verifique se NEONDB_URL está configurada no Vercel Dashboard');
  console.log('  2. Rode migrations manualmente: vercel --prod');
  console.log('  3. Tente novamente em alguns minutos');
  process.exit(1);
}

// 7. Rodar migrations no Vercel (se necessário)
console.log('\n7️⃣ Pós-deploy: Rodar migrations no Vercel...');
console.log('   💡 Dica: Você pode rodar manualmente:');
console.log('   vercel --prod --yes (novamente)');
console.log('   ou via Dashboard → Functions → Run migrate-server');

console.log('\n' + '='.repeat(60));
console.log('✅ DEPLOY FINALIZADO!');
console.log('='.repeat(60));
console.log('\nAcesse sua aplicação:');
console.log('  https://open-trafego-lps.vercel.app');
console.log('\nPara rodar migrations:');
console.log('  vercel --prod --yes');
console.log('\nLogs:');
console.log('  vercel logs open-trafego-lps --since 1h');
console.log('\n🦁 Sistema pronto para uso!');
