# 🧠 Claw Knowledge Nexus

**Grupo de Estudos Universal** — Aprenda tudo, de programação a geopolítica, de vendas a hacking ético.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-18+-green)

---

## 📋 Visão Geral

O **Claw Knowledge Nexus** é uma plataforma completa de estudo colaborativo, projetada para explorar **qualquer área do conhecimento**. Desde fundamentos de programação até geopolítica contemporânea, técnicas de vendas, redes neurais, segurança cibernética, hacking ético, filosofia e muito mais.

### Características

- ✅ **20 categorias de estudo** pré-configuradas
- ✅ **Biblioteca de recursos** com 50+ artigos/guías em Markdown
- ✅ **Sistema de auto-aprendizagem** com indexação e busca
- ✅ **90 templates de páginas** (30 formulários, 30 landing pages, 30 hero sections)

---

## 🧪 Páginas de Teste (Templates)

Para acelerar o desenvolvimento e fornecer exemplos práticos, o projeto inclui **90 templates HTML** prontos para uso:

### 📝 Formulários (30 templates)
- Formulários de contato genéricos
- Formulários de inscrição
- Formulários de feedback
- Formulários de login/registro
- Templates diversos para diferentes finalidades

**Localização:** `frontend/test-pages/forms/`

### 🚀 Landing Pages (30 templates)
- Páginas de captura de leads
- Páginas de produto
- Páginas de webinar
- Páginas de lançamento
- Templates com design responsivo e moderno

**Localização:** `frontend/test-pages/landing-pages/`

### 🎯 Hero Sections (30 templates)
- Seções hero para páginas principais
- Diferentes estilos de call-to-action
- Gradientes variados
- Animações e interações
- Templates mobile-first

**Localização:** `frontend/test-pages/heroes/`

### Como usar
1. Navegue até a pasta desejada
2. Copie o template .html para seu projeto
3. Edite conteúdo, cores e estilos conforme necessidade
4. Integre com backend se necessário

---

## 🎯 Características Principais

- ✅ **20 categorias de estudo** pré-configuradas
- ✅ **Sistema de progresso** por recurso
- ✅ **Badges e gamificação** (XP, níveis, conquistas)
- ✅ **Fórum integrado** para discussões
- ✅ **Calendário de estudos** com agendamento
- ✅ **Dashboard** de métricas pessoais e do grupo
- ✅ **Busca global** unificada
- ✅ **Backend Node.js + Express** + PostgreSQL (NeonDB)
- ✅ **Frontend responsivo** (dark mode)
- ✅ **Docker & docker-compose** para deploy instantâneo
- ✅ **Offline-first** (cache localStorage)

---

## 🚀 Quick Start

### Opção 1 — Docker (Recomendado)

```bash
# 1. Clone o repositório
cd claw-knowledge-hub

# 2. Configure variáveis
cp .env.example .env.local
# Editar .env.local se necessário (NEONDB_URL)

# 3.Suba com docker-compose
docker-compose up --build

# 4. Acesse
http://localhost:3002
```

### Opção 2 — Manual (Node.js + NeonDB)

```bash
# 1. Instalar dependências
npm install

# 2. Configurar .env
cp .env.example .env
# Editar NEONDB_URL com sua string de conexão NeonDB

# 3. Executar migrações
npm run migrate

# 4. Importar knowledge-base (opcional, popula a tabela resources)
npm run import:kb

# 5. Iniciar servidor
npm start
# Ou em desenvolvimento:
npm run dev
```

Acesse: `http://localhost:3002`

---

## 🗄️ Estrutura do Projeto

```
claw-knowledge-hub/
├── backend/
│   ├── src/
│   │   └── server.js         # API Express
│   ├── migrations/
│   │   └── create-schema.sql # Schema completo do banco
│   ├── tools/
│   │   ├── import-knowledge.js  # Importa arquivos da knowledge-base
│   │   └── seed.js              # Dados iniciais
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── index.html
│   ├── css/style.css
│   └── js/app.js
├── knowledge-base/              # Conteúdos Markdown/HTML
│   ├── programming/
│   ├── marketing/
│   ├── sales/
│   ├── neural-tech/
│   ├── ai-ml/
│   ├── geopolicy/
│   ├── security/
│   ├── hacking/
│   ├── future-tech/
│   ├── philosophy/
│   └── ... (outras categorias)
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## 📚 Categorias de Estudo

| Categoria | Descrição | Exemplo |
|-----------|-----------|---------|
| **Programação** | Linguagens, frameworks, algoritmos, arquitetura | Python, JavaScript, Sistemas Distribuídos |
| **Marketing** | Estratégias de mercado, branding, growth hacking | SEO, Growth, Copywriting |
| **Vendas** | Técnicas de vendas, funil, persuasão, closing | SPIN Selling, Challenger Sale |
| **Técnicas Neurais** | Redes neurais, deep learning, arquiteturas | CNN, RNN, Transformers |
| **IA** | Generative AI, prompt engineering, agentes | GPT, Claude, RAG, LangChain |
| **Geopolítica** | Relações internacionais, conflitos, poder global | Indo-Pacífico, EUA-China |
| **Tecnologias** | Hardware, inovações, trend analysis | Quantum computing, Biotech |
| **Segurança** | Cibersecurity, ethical hacking, threat intel | Pentest, Malware analysis |
| **Hacking** | Penetration testing, exploit development | Active Directory attacks |
| **Filosofia** | Pensamento crítico, ética, lógica | Estoicismo, Epistemologia |
| **Ciência** | Física, matemática, biologia, pesquisa | Cosmologia, Genética |
| **Economia** | Macro/microeconomia, mercados, finanças | Crypto, Monetary policy |
| **História** | Eventos históricos, civilizações, evolução | Guerra Fria, Revoluções |
| **Psicologia** | Comportamento humano, cognição, neuromarketing | Viéses cognitivos |
| **Direito** | Legislação, jurisprudência, direitos digitais | LGPD, Creative Commons |
| **Linguagens** | Aprendizado de idiomas, comunicação | Inglês técnico, Chinês |
| **Arte & Design** | Criatividade, UI/UX, branding, estética | Design Thinking |
| **Música** | Teoria musical, produção audio, sound design | Mixagem masterização |
| **Saúde** | Medicina, nutrição, fitness, bem-estar mental | Nutrição esportiva |
| **Culinária** | Gastronomia, técnicas culinárias, food science | Sushi, Fermentação |

---

## 🎯 Como Usar

1. **Naveguem pelo Dashboard** — Veja estatísticas do grupo
2. **Explore Categorias** — Clique em uma área de interesse
3. **Escolha um Recurso** — Artigos, vídeos, cursos, livros
4. **Atualize seu Progresso** — Marque como concluído, em andamento
5. **Ganhe XP & Badges** — Sistema gamificado
6. **Participe de Discussões** — Fórum por categoria
7. **Agende Estudos** — Use o calendário para sessões
8. **Busque Conteúdo** — Busca global em tudo

---

## 🔧 API Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/health` | Saúde do serviço |
| GET | `/api/categories` | Listar categorias |
| GET | `/api/resources` | Listar recursos (filtros: category_id, tags, search) |
| POST | `/api/progress` | Registrar progresso (resource_id, user_id, status) |
| GET | `/api/progress/:userId` | Progresso do usuário |
| GET | `/api/badges` | Listar badges disponíveis |
| GET | `/api/badges/:userId` | Badges do usuário |
| GET | `/api/discussions` | Discussões ativas |
| POST | `/api/discussions` | Criar discussão |
| GET | `/api/comments/:discussionId` | Comentários |
| POST | `/api/comments` | Adicionar comentário |
| GET | `/api/calendar` | Eventos agendados |
| POST | `/api/calendar` | Criar evento de estudo |
| GET | `/api/dashboard/stats` | Estatísticas gerais do grupo |
| GET | `/api/search?q=...` | Busca global (recursos + discussões) |

---

## 🧩 Gamificação

### Sistema de XP

| Ação | XP Ganho |
|------|----------|
| Completar recurso | +10 |
| Recurso difícil (nível 4+) | +30 |
| Helpful comment (upvotes) | +15 por upvote |
| Criar discussão popular | +50 |
| Streak de 7 dias | +100 |
| Badge desbloqueada | +50~1000 (variável) |
| Mentorar outro usuário | +100 |

### Níveis

| Nível | XP Necessário | Cor |
|-------|---------------|-----|
| 1 — Iniciante | 0 | Cinza |
| 2 — Competente | 100 | Azul |
| 3 — Avançado | 500 | Roxo |
| 4 — Especialista | 2000 | Laranja |
| 5 — Mestre | 5000 | Vermelho |
| 6 — Grão-Mestre | 10000 | Dourado |
| 7+ — Lenda | 25000+ | Rainbow |

### Badges (exemplos)

| Badge | Critério | XP |
|-------|----------|----|
| Primeiro Passo | Primeiro recurso concluído | 50 |
| Maratonista | 10 horas de estudo total | 200 |
| Polímata | Progresso em 10+ categorias | 500 |
| Noite Adentro | Estudou entre 2h-5h da manhã | 100 |
| Mentor | 50 comentários úteis | 250 |
| Colecionador | 20 badges diferentes | 400 |

---

## 🛠️ Desenvolvimento

### Comandos úteis

```bash
# Backend
npm install          # Instalar dependências
npm run dev          # Dev com hot reload (nodemon)
npm start            # Produção
npm run migrate      # Executar migrations do banco
npm run import:kb    # Importar knowledge-base para DB
npm run seed         # Popular dados iniciais

# Frontend
# Os arquivos estáticos são servidos diretamente pelo backend
```

### Adicionar novo conteúdo

1. Coloque o arquivo na pasta adequada em `knowledge-base/`
   - Ex: `knowledge-base/ai-ml/minha-aula.md`
2. Execute `npm run import:kb` para importar para o banco
3. Ou crie manualmente via API POST `/api/resources`

### Adicionar nova categoria

```sql
INSERT INTO categories (name, description, icon, color, order_index)
VALUES ('Nova Categoria', 'Descrição longa', '🔮', '#7B4FE9', 99);
```

---

## 🌐 Deployment

### Railway

```bash
# 1. Push para GitHub (main branch)
git add .
git commit -m "Deploy: latest"
git push origin main

# 2. No dashboard Railway.app:
# - New Project → Connect GitHub repo
# - Add Variable: NEONDB_URL=sua_string_neon
# - Deploy automático hatch

# 3. (Opcional) Custom domain
```

### Vercel (Serverless Functions)

```bash
# Nota: Vercel é otimizado para serverless, mas este projeto usa Express.
# Pode-se usar Vercel com a configuração serverless functions.
# Ver vercel.json para exemplo.

vercel --prod
```

### Docker em qualquer VPS

```bash
docker-compose up -d
# Servidor rodando na porta 3002
```

---

## 🔒 Segurança

- **Variáveis de ambiente**: Nunca comitar NEONDB_URL, JWT_SECRET
- **HTTPS**: Em produção, use proxy reverso (nginx, Traefik) com TLS
- **Rate limiting**: Configurado (15 min, 100 reqs)
- **SQL Injection**: Protegido via parâmetros nomeados (?)
- **CORS**: Configure `ALLOWED_ORIGINS` conforme necessário
- **JWT**: Futuramente para autenticação real
- **Auditoria**: Logs, access control plane

---

## 📈 Roadmap

- [ ] Autenticação JWT completa (login/cadastro)
- [ ] Sistema de recomendações (collaborative filtering)
- [ ] Editor de markdown integrado (criar recursos no frontend)
- [ ] Gamificação avançada (streaks, leagues)
- [ ] Notificações por email (novas discussões, badges)
- [ ] Mobile app (React Native)
- [ ] Integração com Telegram/Discord bots
- [ ] Export de progresso (PDF, CSV)
- [ ] API pública (para integrações externas)
- [ ] Plugin para VS Code

---

## 📊 Stack Tecnológica

- **Backend**: Node.js 18+, Express
- **Database**: PostgreSQL 15 (NeonDB serverless)
- **Frontend**: Vanilla JS + CSS (sem build)
- **Estilos**: CSS Variables, Flexbox, Grid
- **Deploy**: Docker + Docker Compose
- **Extra**: Font Awesome icons (via Google Fonts), Inter font

---

## 📚 Recursos Sugeridos

### Para começar em programação
- [freeCodeCamp](https://www.freecodecamp.org/) — Curso gratuito completo
- [CS50 Harvard](https://cs50.harvard.edu/) — Introdução à Ciência da Computação

### Para marketing & vendas
- [HubSpot Academy](https://academy.hubspot.com/) — Certificações gratuitas
- [Marketing Evan Williams](https://evanwilliams.com/) — Blog do fundador do Medium

### Para IA & Neural
- [Fast.ai](https://www.fast.ai/) — Deep learning prático
- [Deep Learning Book](https://www.deeplearningbook.org/) — Teoria formal

### Para cybersecurity
- [TryHackMe](https://tryhackme.com/) — Labs hands-on
- [PortSwigger Web Security Academy](https://portswigger.net/web-security) — Gratuito e excelente

### Para geopolítica
- **Foreign Affairs** — Artigos de especialistas
- **The Economist** — Análise global
- **CSIS** — Center for Strategic and International Studies

---

## 🤝 Contribuindo

1. **Fork** este repositório
2. **Branch** feature (`git checkout -b feature/incrivel`)
3. **Commit** mudanças (`git commit -m 'Add: nova feature'`)
4. **Push** para branch (`git push origin feature/incrivel`)
5. **Open Pull Request** com descrição clara

**Padrões:**
- Sempre usar `ESLint` (se configurado)
- Seguir estilo de código existente
- Documentar mudanças no README se necessário
- Testar antes de enviar PR

---

## 📄 License

MIT © 2025 Claw Knowledge Nexus

- Uso comercial permitido
- Modificação permitida
- Atribuição required

---

## 🧠 Inspiração

Este projeto foi inspirado pela necessidade de um **espaço aberto e estruturado** para aprendizado interdisciplinar. Em um mundo em constante mudança, a capacidade de aprender rapidamente sobre qualquer tema é superpoder.

---

## 📞 Contato & Suporte

- **Issues**: Use o GitHub Issues para bugs e features
- **Discussions**: Use GitHub Discussions para perguntas
- **Email**: contato@claw.com.br (futuro)

---

**“Aquele que não para de aprender, nunca envelhece.”** — Frank Lloyd Wright

**“O conhecimento é poder.”** — Francis Bacon

**“Aprender tudo é impossible, mas tentar é obrigatório.”** — Clawdiao 🦁
