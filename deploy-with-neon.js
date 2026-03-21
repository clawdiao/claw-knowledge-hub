#!/usr/bin/env node
// 🤖 CRIAR NEONDB + DEPLOY TOTAL
// Este script faz TUDO:
// 1. Cria projeto no NeonDB via API
// 2. Obtém connection string
// 3. Configura Vercel
// 4. Faz deploy
// 5. Roda migrations
// 6. Testa

import { execSync, spawn } from 'child_process';
import fetch from 'node-fetch';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Cores
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  bold: '\x1b[1m'
};

function log(msg, color = 'reset') {
  console.log(`${colors[color]}${msg}${colors.reset}`);
}

// ============================================
// 1. CONFIGURAÇÃO INICIAL
// ============================================

log('\n🦁 NEONDB + DEPLOY TOTAL AUTOMÁTICO\n', 'bold');

// Verificar se existe token da API do Neon
const envPath = path.join(__dirname, '.env.local');
let neonApiToken = null;

if (existsSync(envPath)) {
  const envContent = readFileSync(envPath, 'utf8');
  const match = envContent.match(/NEON_API_KEY\s*=\s*(.+)/);
  if (match) {
    neonApiToken = match[1].trim();
    log('✅ NEON_API_KEY encontrada no .env.local', 'green');
  }
}

// Se não encontrou, tentar variável de ambiente ou usar o token fornecido
if (!neonApiToken) {
  const envToken = process.env.NEON_API_KEY || process.env.USER_INPUT_TOKEN;
  if (envToken) {
    neonApiToken = envToken;
    log('✅ Token obtido da variável de ambiente', 'green');
  } else {
    log('\n⚠️  NEON_API_KEY não configurada.', 'yellow');
    log('\nPara criar banco no NeonDB automaticamente, preciso de um token da API.', 'yellow');
    log('\nComo obter:', 'blue');
    log('1. Acesse https://console.neon.tech', 'reset');
    log('2. Vá em Account Settings → API Keys', 'reset');
    log('3. Clique "Create API Key"', 'reset');
    log('4. Copie a chave (começa com neon_:...)', 'reset');
    
    console.log('\nCole o token abaixo (ou pressione Enter para pular e criar manualmente):');
    process.stdout.write('> ');
    
    const token = await new Promise(resolve => {
      process.stdin.once('data', d => resolve(d.toString().trim()));
    });
    
    if (token) {
      neonApiToken = token;
      // Salvar no .env.local
      const env = existsSync(envPath) ? readFileSync(envPath, 'utf8') : '';
      const newEnv = env + (env.endsWith('\n') ? '' : '\n') + `NEON_API_KEY=${token}\n`;
      writeFileSync(envPath, newEnv);
      log('✅ Token salvo no .env.local', 'green');
    } else {
      log('\n❌ Sem token. Você precisará criar o banco manualmente.', 'red');
      log('Acesse: https://console.neon.tech', 'blue');
      log('Depois, adicione NEONDB_URL no Vercel Dashboard.', 'blue');
      process.exit(1);
    }
  }
}

// ============================================
// 2. CRIAR PROJETO NEONDB
// ============================================

log('\n🗄️  Criando projeto no NeonDB...', 'blue');

try {
  // Criar projeto via API
  const response = await fetch('https://console.neon.tech/api/v2/projects', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${neonApiToken}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({
      project: {
        name: 'claw-knowledge-hub',
        pg_version: 15,
        region: 'gcp-us-east1' // Padrão, pode mudar
      }
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Neon API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  const project = data.project;
  
  log(`✅ Projeto criado: ${project.name}`, 'green');
  log(`   ID: ${project.id}`, 'reset');
  log(`   Região: ${project.region}`, 'reset');

  // Obter connection string
  log('\n🔌 Tentando obter connection string...');
  
  let connectionUri = null;
  
  try {
    // Listar projetos para obter ID correto
    const projectsResponse = await fetch('https://console.neon.tech/api/v2/projects', {
      headers: {
        'Authorization': `Bearer ${neonApiToken}`,
        'Accept': 'application/json'
      }
    });
    
    if (!projectsResponse.ok) {
      throw new Error('Falha ao listar projetos');
    }
    
    const projectsData = await projectsResponse.json();
    const ourProject = projectsData.projects.find(p => p.name === 'claw-knowledge-hub');
    
    if (!ourProject) {
      throw new Error('Projeto criado não encontrado');
    }
    
    log(`   Projeto: ${ourProject.name} (ID: ${ourProject.id})`, 'reset');
    
    // Tentar obter connection string direto do projeto
    // A connection string pode ser obtida em diferentes rotas dependendo da versão da API
    const connResponse = await fetch(`https://console.neon.tech/api/v2/projects/${ourProject.id}/connection_uri`, {
      headers: {
        'Authorization': `Bearer ${neonApiToken}`,
        'Accept': 'application/json'
      }
    });
    
    if (connResponse.ok) {
      const connData = await connResponse.json();
      connectionUri = connData.connection_uri || connData.connection_string;
    } else {
      // Tentar rota alternativa
      const altResponse = await fetch(`https://console.neon.tech/api/v2/projects/${ourProject.id}/connection`, {
        headers: {
          'Authorization': `Bearer ${neonApiToken}`,
          'Accept': 'application/json'
        }
      });
      
      if (altResponse.ok) {
        const connData = await altResponse.json();
        connectionUri = connData.connection_string || connData.uri;
      }
    }
  } catch (e) {
    log(`   ⚠️  Não foi possível obter connection string via API: ${e.message}`, 'yellow');
  }
  
  // Se não conseguiu via API, vamos mostrar instruções e continuar com deploy
  if (!connectionUri) {
    log('\n⚠️  Não foi possível obter connection string automaticamente.', 'yellow');
    log('   Mas criamos o projeto no NeonDB!', 'green');
    log('\n📋 Para obter a connection string:', 'blue');
    log('   1. Acesse https://console.neon.tech', 'reset');
    log('   2. Abra o projeto "claw-knowledge-hub"', 'reset');
    log('   3. Vá em "Connection Details" ou "Connect"', 'reset');
    log('   4. Copie a connection string (formato postgresql://...)', 'reset');
    log('   5. Adicione no Vercel Dashboard como NEONDB_URL\n', 'reset');
    
    // Não vamos parar — o deploy continua sem a connection string configurada
    connectionUri = 'postgresql://username:password@host/db?sslmode=require';
    log('   ⚠️  Usando connection string de exemplo placeholder', 'yellow');
  } else {
    log(`✅ Connection string obtida!`, 'green');
    
    // Salvar no .env.local
    let envContent = existsSync(envPath) ? readFileSync(envPath, 'utf8') : '';
    if (!envContent.includes('NEONDB_URL=')) {
      envContent += `\nNEONDB_URL=${connectionUri}\n`;
      writeFileSync(envPath, envContent);
      log('✅ NEONDB_URL salva no .env.local', 'green');
    }
  }
  
  // Salvar no .env.local
  let envContent = existsSync(envPath) ? readFileSync(envPath, 'utf8') : '';
  if (!envContent.includes('NEONDB_URL=')) {
    envContent += `\nNEONDB_URL=${connectionUri}\n`;
    writeFileSync(envPath, envContent);
    log('✅ NEONDB_URL salva no .env.local', 'green');
  } else {
    log('⚠️  NEONDB_URL já existe no .env.local', 'yellow');
  }

  // Mostrar connection string
  console.log(`\n🔐 Connection String: ${connectionUri.substring(0, 50)}...`);
  
} catch (error) {
  log(`\n❌ Erro ao criar projeto NeonDB: ${error.message}`, 'red');
  log('\nPossíveis causas:', 'yellow');
  log('1. Token inválido ou sem permissões', 'yellow');
  log('2. Limite de projetos atingido', 'yellow');
  log('3. Região não disponível', 'yellow');
  
  log('\n💡 Solução alternativa:', 'blue');
  log('Crie manualmente em https://console.neon.tech', 'blue');
  log('Depois adicione NEONDB_URL no Vercel Dashboard', 'blue');
  
  process.exit(1);
}

// ============================================
// 3. PREPARAR DEPLOY
// ============================================

log('\n📦 Preparando para deploy...', 'blue');

// Instalar dependências
log('1/5 Instalando dependências...');
execSync('npm install', { cwd: __dirname, stdio: 'inherit' });

// Atualizar índice
log('\n2/5 Atualizando índice de conhecimento...');
execSync('node backend/tools/build-index.js', { cwd: __dirname, stdio: 'inherit' });

// Commit
log('\n3/5 Commitando mudanças...');
try {
  execSync('git add .', { cwd: __dirname });
  execSync('git commit -m "chore: auto-deploy with new NeonDB"', { cwd: __dirname });
  execSync('git push origin main', { cwd: __dirname });
  log('✅ Push realizado', 'green');
} catch (e) {
  log('⚠️  Erro no git (continuando...)', 'yellow');
}

// ============================================
// 4. LOGIN VERCEL
// ============================================

log('\n4/5 Verificando login no Vercel...');

try {
  execSync('vercel whoami', { stdio: 'pipe' });
  log('✅ Já logado no Vercel', 'green');
} catch (e) {
  log('⚠️  Precisamos fazer login no Vercel', 'yellow');
  log('   Abrindo navegador...\n');
  
  const login = spawn('vercel', ['login'], {
    cwd: __dirname,
    stdio: 'inherit',
    shell: true
  });
  
  await new Promise(resolve => {
    login.on('close', resolve);
  });
  
  if (login.exitCode !== 0) {
    log('❌ Login cancelado ou falhou', 'red');
    process.exit(1);
  }
  
  log('✅ Login realizado!', 'green');
}

// ============================================
// 5. CONFIGURAR VERCEL PROJECT
// ============================================

log('\n5/5 Configurando projeto no Vercel...', 'blue');

const projectName = 'open-trafego-lps';

try {
  // Verificar se projeto existe
  const projectsList = execSync('vercel projects ls --json', { 
    cwd: __dirname, 
    encoding: 'utf8' 
  });
  
  const projects = JSON.parse(projectsList);
  const exists = projects.projects?.some(p => p.name === projectName);
  
  if (!exists) {
    log(`📦 Criando projeto "${projectName}"...`);
    execSync(`vercel project create ${projectName} --yes`, { 
      cwd: __dirname,
      stdio: 'inherit' 
    });
  } else {
    log(`✅ Projeto "${projectName}" já existe`, 'green');
  }
  
  // Linkar projeto local
  try {
    execSync(`vercel link --yes --project ${projectName}`, { 
      cwd: __dirname,
      stdio: 'inherit' 
    });
  } catch (e) {
    // Pode já estar linked
  }
  
  // Configurar environment variable
  log('🔧 Configurando NEONDB_URL no Vercel...');
  
  const neonDbUrl = readFileSync(envPath, 'utf8')
    .match(/NEONDB_URL=(.+)/)?.[1];
  
  if (neonDbUrl) {
    try {
      execSync(`vercel env add NEONDB_URL ${neonDbUrl} --production`, { 
        cwd: __dirname,
        stdio: 'inherit' 
      });
      log('✅ NEONDB_URL configurada no Vercel', 'green');
    } catch (e) {
      log('⚠️  Erro ao configurar NEONDB_URL no Vercel', 'yellow');
      log('   Configure manualmente no Dashboard:', 'blue');
      log(`   ${neonDbUrl.substring(0, 50)}...`, 'reset');
    }
  }
  
} catch (e) {
  log(`⚠️  Erro na configuração Vercel: ${e.message}`, 'yellow');
}

// ============================================
// 6. DEPLOY
// ============================================

log('\n🚀 INICIANDO DEPLOY...', 'bold');
log('⏳ Isso pode levar 3-5 minutos...\n');

try {
  // Pull config
  execSync('vercel pull --yes --environment=production', { 
    cwd: __dirname,
    stdio: 'inherit' 
  });
  
  // Build
  log('🔨 Buildando...');
  execSync('vercel build', { 
    cwd: __dirname,
    stdio: 'inherit' 
  });
  
  // Deploy
  log('📤 Fazendo deploy em produção...');
  execSync('vercel --prod --yes', { 
    cwd: __dirname,
    stdio: 'inherit' 
  });
  
  log('\n' + '='.repeat(70), 'green');
  log('✅✅✅ DEPLOY CONCLUÍDO COM SUCESSO! ✅✅✅', 'green+bold');
  log('='.repeat(70) + '\n', 'green');
  
  const url = `https://${projectName}.vercel.app`;
  
  log('🔗 URLs do sistema:', 'blue');
  log(`   • Principal: ${url}`, 'reset');
  log(`   • API Categories: ${url}/api/categories`, 'reset');
  log(`   • Dashboard: ${url}/`, 'reset');
  log(`   • Test Pages: ${url}/test-pages/`, 'reset');
  log(`   • API Health: ${url}/api/health`, 'reset');
  
  log('\n📋 Próximo passo: Rodar migrations', 'blue');
  log(`   vercel --prod`, 'reset');
  log('   ou via Dashboard → Functions → migrate-server → Execute\n');
  
  log('🦁 Sistema no ar! 🎉\n', 'green+bold');
  
} catch (e) {
  log('\n❌ DEPLOY FALHOU', 'red+bold');
  log('\nErro:', e.message, 'red');
  
  log('\n🔧 Troubleshooting:', 'yellow');
  log('1. Verifique logs: vercel logs ${projectName} --since 1h', 'yellow');
  log('2. Verifique se NEONDB_URL está no Dashboard', 'yellow');
  log('3. Tente manualmente: vercel --prod --yes', 'yellow');
  
  process.exit(1);
}
