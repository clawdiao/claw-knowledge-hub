# ⚡ Quick Start — Deploy em 5 Minutos

## 📋 Pré-requisitos

- Conta no [Vercel](https://vercel.com) (gratuita)
- Projeto no [NeonDB](https://console.neon.tech) (gratuito)

---

## 🚀 Passo a Passo

### 1️⃣ Criar Banco NeonDB (2 min)

1. Acesse https://console.neon.tech
2. Clique "Create Project"
3. Nome: `claw-knowledge-hub` (ou nome de sua preferência)
4. Região:選擇 mais próxima (São Paulo ou US East)
5. Clique "Create Project"
6. Após criar, vá em **Connection Details**
7. Copie a **Connection String** (formato `postgresql://...`)

### 2️⃣ Configurar Vercel (1 min)

1. No Vercel Dashboard, clique "New Project"
2. Importe repositório `clawdiao/claw-knowledge-hub` (ou seu fork)
3. Em **Environment Variables**, adicione:

```
NEONDB_URL=sua_connection_string_aqui
JWT_SECRET=qualquer-string-aleatória-aqui
```

4. Clique **Deploy**

### 3️⃣ Aguardar Deploy (2 min)

Vercel vai:
- Instalar dependências
- Fazer build
- Deploy em ~60-90 segundos

### 4️⃣ Rodar Migrations (30 seg)

Após deploy, abra terminal:

```bash
# Login no Vercel (se ainda não logado)
vercel login

# Executar migrations no production
vercel --prod --yes
```

Ou via Dashboard:
- Vá em Project → Functions → Run
- Selecione `migrate-server`
- Execute

---

## ✅ Testar

Após migrations, acesse:

```
https://seu-app.vercel.app/api/categories
```

Deve retornar JSON com 20 categorias.

Dashboard:
```
https://seu-app.vercel.app/
```

---

## 🐛 Problemas Comuns

### "Database connection error"
→ Verifique se `NEONDB_URL` está correta no Vercel Dashboard
→ Teste a connection string localmente primeiro

### "Migrations failed"
→ Rode `npm run migrate` local primeiro para validar
→ Verifique se o banco está ativo

### "Function timeout"
→ Aumente timeout no vercel.json
→ Verifique queries lentas

---

## 🎯 Check-list Rápido

- [ ] NeonDB criado
- [ ] Connection string copiada
- [ ] Vercel project criado
- [ ] NEONDB_URL configurada no Vercel
- [ ] Deploy executado
- [ ] Migrations rodadas
- [ ] `/api/categories` retorna JSON
- [ ] Dashboard carrega

---

## 📚 Mais Informações

- **Guia completo:** `DEPLOY.md`
- **Docs:** https://docs.openclaw.ai
- **Repositório:** https://github.com/clawdiao/claw-knowledge-hub

---

**🦁 Precisando de ajuda?** Pague no Discord: https://discord.com/invite/clawd
