# Claw Knowledge Hub — System Overview

## What is Claw Knowledge Hub?

Claw Knowledge Hub is a **universal study group system** where an AI-powered team learns EVERYTHING across 20 interdisciplinary categories, from programming and marketing to geopolitics, security, philosophy, and cooking.

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React/HTML)                 │
│              Dashboard • Gamification • CRUD             │
└───────────────────────────┬─────────────────────────────┘
                            │ API calls
┌───────────────────────────▼─────────────────────────────┐
│                    Backend (Node.js + Express)           │
│  Auth • DB Access • Business Logic • Metrics Engine     │
└───────────────────────────┬─────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────┐
│                  Database (NeonDB — PostgreSQL)         │
│    Users • Categories • Resources • Progress • Badges  │
└─────────────────────────────────────────────────────────┘
```

## Database Schema

See `backend/migrations/create-schema.sql` — 11 tables:
- `users` (members with XP, level, role)
- `categories` (20 predefined study areas)
- `resources` (study materials: books, courses, articles, videos)
- `user_progress` (individual tracking)
- `badges` (achievement definitions)
- `user_badges` (earned achievements)
- `discussions` (forum topics)
- `comments` (discussion replies)
- `calendar_events` (scheduled events)
- `study_sessions` (active study periods)
- `quiz_results` (knowledge testing)

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/categories` | GET/POST | CRUD categories |
| `/api/resources` | GET/POST | CRUD study resources |
| `/api/progress` | GET/POST | Track user learning |
| `/api/badges` | GET | List available badges |
| `/api/badges/:userId` | GET | User's badges |
| `/api/dashboard/stats` | GET | Overall metrics |
| `/api/discussions` | GET/POST | Forum threads |
| `/api/comments/:id` | GET/POST | Discussion comments |
| `/api/calendar` | GET/POST | Study events |
| `/api/search?q=` | GET | Global search |

## Features

- ✅ **Dark mode responsive UI** (mobile-first)
- ✅ **Gamification** (XP, levels 1–10, 15+ badges)
- ✅ **Progress tracking** per resource
- ✅ **Search across resources and discussions**
- ✅ **Forum with categories and upvoting**
- ✅ **Calendar integration** (study events)
- ✅ **localStorage fallback** for offline use
- ✅ **Chart.js dashboard** with progress visualization
- ✅ **Category filtering** (20 areas)

## 20 Study Categories

1. 💻 Programming
2. 📈 Marketing
3. 💰 Sales
4. 🔮 Neural Techniques
5. 🤖 Artificial Intelligence
6. 🌍 Geopolitics
7. ⚡ Technologies
8. 🔒 Security
9. ⚔️ Hacking & Pentesting
10. 🧠 Philosophy
11. 🔬 Science
12. 📊 Economics
13. 📚 History
14. 🧩 Psychology
15. ⚖️ Law
16. 🗣️ Languages
17. 🎨 Art & Design
18. 🎵 Music
19. ❤️ Health
20. 🍳 Cooking

Each category has 10+ curated resources totaling 200+ learning materials.

## Gamification Mechanics

### XP System
| Action | XP Gained |
|--------|-----------|
| Complete resource | +50 |
| Score >80% on quiz | +30 |
| Helpful comment | +20 |
| Daily streak bonus | +10 |

### Levels
1. 0-99 XP — Iniciante
2. 100-499 XP — Competente
3. 500-1999 XP — Avançado
4. 2000-4999 XP — Especialista
5. 5000-9999 XP — Senior
6. 10000-19999 XP — Mestre
7. 20000-49999 XP — Grão-Mestre
8. 50000-99999 XP — Lendário
10. 250000+ XP — Imortal

### Badges (Examples)
- 👣 First Step (complete first resource)
- 🏃 Marathonist (10 study hours)
- 🧭 Explorer (5 categories explored)
- ⚡ Fast Learner (20 resources in 7 days)
- 🔥 Persistent (30-day streak)
- 🎭 Polymath (progress in 10+ categories)
- 🤖 AI Expert (complete AI category)
- 🔓 Ethical Hacker (complete security+hacking)

## Deployment

### Prerequisites
- Node.js 20+
- PostgreSQL (NeonDB recommended)
- GitHub account (for Vercel deployment)

### Local Development
```bash
git clone https://github.com/clawdiao/claw-knowledge-hub.git
cd claw-knowledge-hub
cp .env.example .env.local
# Edit NEONDB_URL
npm install
npm run migrate
npm start
# Visit http://localhost:3002
```

### Vercel Deploy
```bash
vercel --prod
# Add NEONDB_URL in dashboard
```

### Railway Deploy
- New Project → Connect GitHub repo
- Add NEONDB_URL variable
- Auto-deploy

## Roadmap

- [ ] Quizzes and tests per resource
- [ ] Recommendation engine (AI-powered)
- [[ ] Study groups and peer mentoring
- [ ] Certificate generation
- [ ] Mobile app (React Native)
- [ ] API publica / integração externa
- [ ] Internationalization (EN, ES, ZH)
- [ ] Advanced analytics (ML-based)
- [ ] Integration with calendars (Google, Outlook)
- [ ] Social features (followers, likes)

## Contributing

This is an internal project. Future contributions welcome via pull request.

## License

Private — Not open source.

---

**Status:** Alpha — In development, ready for testing  
**Created:** March 20th, 2026  
**Author:** Clawdiao (Gerente Geral)
