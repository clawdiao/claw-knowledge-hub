# 🚀 Deploy Guide — Claw Knowledge Hub

## Pré-requisitos

- Conta no [Vercel](https://vercel.com)
- Projeto criado no [NeonDB](https://console.neon.tech)
- Git instalado

---

## ✅ Passo 1: Configurar Banco de Dados NeonDB

1. Acesse https://console.neon.tech
2. Crie um novo projeto (ou use existente)
3. Copie a **Connection String** (formato: `postgresql://...`)
4. Cole no `.env.local` substituindo o placeholder:

```env
NEONDB_URL=sua_connection_string_aqui
DATABASE_URL=${NEONDB_URL}
```

---

## ✅ Passo 2: Rodar Migrations (Local)

Antes de deploy, teste localmente:

```bash
# Instalar dependências
npm install

# Rodar migrations (cria tabelas)
npm run migrate
```

Se tudo der certo, você verá:
```
✅ Database schema created successfully
```

---

## ✅ Passo 3: Deploy Automático (Vercel GitHub Integration)

### Opção A — Via Vercel CLI (Recomendado)

```bash
# Login no Vercel (se ainda não logado)
vercel login

# Deploy em produção
vercel --prod --yes
```

### Opção B — Via Dashboard Vercel

1. Vá para https://vercel.com/new
2. Importe repositório `clawdiao/claw-knowledge-hub`
3. Configure Environment Variables:
   - `NEONDB_URL` (sua connection string)
   - `JWT_SECRET` (string aleatória)
   - `FRONTEND_URL` (será preenchido automaticamente)
4. Clique em **Deploy**
5. Aguarde ~2 minutos

---

## ✅ Passo 4: Pós-Deploy

### 4.1 Rodar Migrations no Produção

Após deploy, execute migrations no ambiente remoto:

```bash
# Usando Vercel CLI
vercel env add NEONDB_URL  # já configurado no passo 3
vercel --prod --yes
```

Ou manualmente via Vercel Dashboard:
1. Vá em Project Settings → Environment Variables
2. Adicione `NEONDB_URL` com sua connection string
3. Redeploy

### 4.2 Testar API

Após deploy, acesse:

```
https://seu-app.vercel.app/api/categories
```

Deve retornar JSON com as 20 categorias.

---

## 📱 Acesso ao Sistema

- **Frontend:** `https://seu-app.vercel.app`
- **API Docs:** `https://seu-app.vercel.app/api-docs` (se disponível)
- **Dashboard:** `https://seu-app.vercel.app/dashboard.html`

---

## 🐛 Troubleshooting

### Erro: "Database connection failed"
- Verifique se `NEONDB_URL` está correta no Vercel
- Verifique se o banco está ativo no NeonDB
- Teste a connection string localmente primeiro

### Erro: "Migrations failed"
- Execute `npm run migrate` localmente primeiro
- Verifique se o usuário do banco tem permissão de CREATE

### Erro: 404 em rotas da API
- Verifique se `vercel.json` está configurado corretamente
- Rotas devem ser `/api/*` e arquivos estáticos na raiz

### Erro: "Function timeout"
- Aumente timeout no `vercel.json` se necessário
- Verifique queries lentas no banco

---

## 🔧 Configurações Avançadas

### Custom Domain
1. Vercel Dashboard →Domains
2. Adicione seu domínio
3. Configure DNS conforme instruções

### SSL
Automático no Vercel (Let's Encrypt).

### Logs
```bash
vercel logs seu-app.vercel.app --since 1h
```

---

## 📊 Monitoramento

- **Vercel Analytics:** Dashboard integrado
- **NeonDB Metrics:** Console NeonDB → Metrics
- **Uptime:** Use serviços externos (UptimeRobot, etc)

---

## 🔄 Atualizações Futuras

Para atualizar o sistema:

```bash
git add .
git commit -m "sua mudança"
git push origin main
# Vercel auto-deploy (se configurado)
# Ou: vercel --prod
```

---

## 📚 Estrutura do Projeto

```
claw-knowledge-hub/
├── backend/
│   ├── src/
│   │   ├── server.js        # Express app
│   │   └── routes/          # API routes
│   └── migrations/
│       └── create-schema.sql
├── frontend/
│   ├── index.html           # Dashboard
│   ├── categories.html      # Lista categorias
│   ├── resource.html        # Visualização de recurso
│   └── test-pages/          # 90 templates de teste
├── knowledge-base/          # Conteúdo Markdown
├── vercel.json              # Config Vercel
├── docker-compose.yml
├── .env.local               # Suas variáveis
└── package.json
```

---

## 🎯 Checklist de Deploy

- [ ] NeonDB criado e connection string copiada
- [ ] `.env.local` configurado localmente
- [ ] `npm install` executado
- [ ] `npm run migrate` executado com sucesso
- [ ] `npm run dev` testado localmente (http://localhost:3002)
- [ ] Vercel CLI instalado (`npm i -g vercel`)
- [ ] `vercel login` feito
- [ ] `vercel --prod` executado
- [ ] Environment variables configuradas no Vercel Dashboard
- [ ] Migrations rodadas no production (se necessário)
- [ ] Sistema acessível via `https://seu-app.vercel.app`
- [ ] Categorias carregando (testar `/api/categories`)
- [ ] Recursos aparecendo no dashboard

---

## 🆘 Suporte

- Docs: https://docs.openclaw.ai
- Discord: https://discord.com/invite/clawd
- GitHub Issues: https://github.com/clawdiao/claw-knowledge-hub/issues

---

*Deploy guide v1.0 — Claw Knowledge Hub*
