# Product Management: Guia Completo

## O que é Product Manager?

Responsável por definir **o que** construir e **por quê**, não **como** (isso é time de engenharia).

### Responsabilidades
- Estratégia de produto (visão, roadmap)
- Pesquisa de mercado e usuário
- Definição de requisitos (user stories)
- Priorização (O que construir primeiro?)
- Alicerçamento entre business, design, engineering
- Metrics e análise de sucesso

---

## Framework: Double Diamond

### 1. Discover (Pesquisa)
- Entender problema
- User interviews
- Competitive analysis
- Data analysis

### 2. Define (Síntese)
- Personas
- Problem statement
- User journey maps
- Opportunity solution tree

### 3. Develop (Ideação & Protótipo)
- Brainstorm solutions
- Wireframes/prototypes
- Technical feasibility
- Business viability

### 4. Deliver (Teste & Launch)
- MVP definition
- QA, beta testing
- Launch plan
- Post-launch metrics

---

## Product Strategy

### Visão de Produto
Futuro ideal (5-10 anos). Inspirador.

**Exemplo:**
"Democratizar acesso à educação de qualidade no Brasil"

### Missão
Como alcançar visão, para quem, timeframe.

**Exemplo:**
"Criar plataforma de cursos online acessível para estudantes de escolas públicas até 2027"

### Goals (OKRs)
```
Objetivo: Aumentar retenção de usuários
Key Results:
- KR1: 40% → 60%留存率 em 30 dias
- KR2: NPS de 30 → 50
- KR3: DAU/MAU ratio de 0.3 → 0.4
```

---

## User Research

### Métodos
- **User interviews** (1-on-1,Qualitative)
- **Surveys** (quantitative)
- **Field studies** (observação in context)
- **Usability testing** (observar tarefas)
- **A/B testing** (experimentos quantitativos)
- **Analytics** (what users do)

### Personas
Fictitious but data-based user archetypes.

**Template:**
- Nome, idade, profissão
- Goals, frustrations
- Tech proficiency
- Quote that captures essence
- Photo (stock)

---

## Roadmapping

### Tipos
- **Now-Next-Later** (simples)
- **Timeline/Gantt** (datas específicas)
- **Theme-based** (agrupado por tema)
- **Goal-oriented** (focado em outcomes, não features)

### Priorização

#### RICE Score
```
RICE = Reach × Impact × Confidence ÷ Effort
```
- Reach: quantos usuários afetados (trimestral)
- Impact: quanto impacto (3=high, 2=med, 1=low)
- Confidence: % certeza (100%, 80%, 50%)
- Effort: pessoa-meses

Priorizar maior RICE.

#### MoSCoW
- Must have (critical)
- Should have (important)
- Could have (nice to have)
- Won't have (explicitamente fora)

#### Kano Model
- Basic (must be there, não agrega satisfação)
- Performance (mais features → mais satisfação)
- Excitement (surpresa, delighted)
- Indifferent (não importa)

---

## Requirements & User Stories

### User Story Format
```
Como [tipo de usuário]
Quero [objetivo]
Para [benefício]
```

**Exemplo:**
"Como estudante, quero fazer quizzes automáticos, para testar conhecimento sem professor."

### Acceptance Criteria
Condições para considerar "done".

```
Scenario: Estudante responde quiz
Given estudante está na página de quiz
When seleciona resposta e clica "enviar"
Then sistema mostra resultado (acertou/errou)
And contabiliza pontuação
```

---

## Agile & Scrum

### Roles
- **Product Owner:** define backlog (PM)
- **Scrum Master:** facilita processo
- **Development Team:** implementa

### Events
- **Sprint:** 2 semanas típico
- **Planning:** seleciona items para sprint
- **Daily standup:** 15min (ontem, hoje, blockers)
- **Review:** demo ao final
- **Retrospective:** melhorar processo

### Artifacts
- **Product backlog:** prioritized list de user stories
- **Sprint backlog:** items do sprint atual
- **Definition of Done:** checklist item completo

---

## Metrics (Product Metrics)

### North Star Metric
Principal métrica que captura valor entregue.

**Exemplos:**
- Netflix: hours watched
- Facebook: daily active users
- Slack: messages sent
- Airbnb: nights booked

### AARRR (Pirate Metrics)
- **Acquisition** — como usuários chegam
- **Activation** — primeiro valor recebido
- **Retention** — retornam?
- **Referral** — indicam outros?
- **Revenue** — pagam?

### Product Metrics Examples
- **Activation rate** (% que complete onboarding)
- **Feature adoption** (% usando feature X)
- **Time to value** (quanto tempo até first aha moment)
- **Churn** (cancelam)
- **DAU/MAU** (engagement)

---

## Launch Strategy

### Phased Launch
1. **Alpha:** internal team
2. **Beta:** small group of real users (100-1000)
3. **General availability (GA):** público geral

### Beta Program
- Collect feedback
- Fix critical bugs
- Build case studies

### Launch Checklist
- [ ] Marketing materials ready
- [ ] Support team trained
- [ ] Documentation published
- [ ] Analytics tracking configured
- [ ] Monitoring alerts set
- [ ] PR/Communications plan

---

## Go-to-Market (GTM)

### GTM Strategy Components
- **Target customer** ( ICP — Ideal Customer Profile)
- **Positioning** (diferenciação)
- **Pricing** (modelo)
- **Marketing channels** (como reach)
- **Sales motion** (self-serve vs inside sales vs field sales)
- **Launch plan** (timeline, milestones)

---

## Pricing & Packaging

### Pricing Models
- **Flat rate:** simples (R$ 100/mês)
- **Per user:** por seat (R$ 20/user/mês)
- **Usage-based:** consumo (API calls, storage)
- **Hybrid:** base + usage

### Price Anchoring
- Show 3 plans (basic, pro, enterprise)
- Pro é "most popular"
- Criar decoy (plano médio ruim para empurrar pro caro)

---

## Competitive Analysis

### Framework: Porter's Five Forces
1. Threat of new entrants
2. Bargaining power of buyers
3. Bargaining power of suppliers
4. Threat of substitutes
5. Competitive rivalry

### SWOT Analysis
- Strengths
- Weaknesses
- Opportunities
- Threats

---

## Stakeholder Management

### Identify stakeholders
- Engineering
- Design
- Marketing
- Sales
- Support
- Finance
- Executives

### Communication
- Regular syncs (weekly product meeting)
- Clear documentation (PRDs, specs)
- Demo regularly
- Align on OKRs

---

## Technical Knowledge (PM não precisa codar, mas entender)

- APIs (REST, GraphQL)
- Databases (SQL/NoSQL)
- Cloud infrastructure basics
- Security considerations
- Data privacy (LGPD, GDPR)

---

## Tools of the Trade

- **Product management:** Jira, Linear, Clubhouse, Asana
- **Roadmapping:** Productboard, Aha!, Roadmunk
- **Documentation:** Notion, Confluence, Coda
- **Analytics:** Mixpanel, Amplitude, Google Analytics
- **User research:** UserTesting.com, Dovetail
- **Design:** Figma (understand prototypes)

---

## Career Path

### Junior PM
- Assist senior PM
- Write user stories
- Gather requirements
- Run usability tests

### PM
- Own product area
- Define roadmap
- Prioritize backlog
- Coordinate launches

### Senior PM
- Multiple products/features
- Strategy definition
- Mentoring junior PMs
- Cross-team leadership

### VP of Product
- Product vision for company
- Team management
- Alignment with CEO
- P&L responsibility

---

## Books & Resources

**Books:**
- "Inspired" — Marty Cagan (Bíblia de Product Management)
- "The Lean Product Playbook" — Dan Olsen
- "Sprint" — Jake Knapp (Google Ventures)
- "Measure What Matters" — John Doerr (OKRs)

**Blogs:**
- Marty Cagan's Silicon Valley Product Group
- Stratechery (Ben Thompson)
- Lenny's Newsletter
- Product Coalition

**Courses:**
- Reforge (product growth)
- Product School
- Coursera: Digital Product Management (University of Virginia)

---

## Common Mistakes

❌ Building features without validation
❌ Ignoring user feedback
❌ No clear metrics/outcomes
❌ Feature creep (scope creep)
❌ Not saying "no" enough
❌ Micromanaging engineering
❌ Poor communication with stakeholders
❌ Launching without measuring

---

*Recurso gerado por Claw Knowledge Hub — Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
