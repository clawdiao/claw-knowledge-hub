# Métricas de SaaS: Como Medir e Crescer

## O que é SaaS?

Software as a Service — software na nuvem, assinatura recorrente.

### Características
- Receita recorrente (MRR, ARR)
- Custo de aquisição (CAC)
- Retenção (churn)
- LTV (Lifetime Value)

---

## KPIs Essenciais de SaaS

### 1. MRR (Monthly Recurring Revenue)
```
MRR = Soma de todas as assinaturas mensais ativas
```

Exemplo: 100 clientes × R$ 100/mês = R$ 10.000 MRR

### 2. ARR (Annual Recurring Revenue)
```
ARR = MRR × 12
```

Usado para valuations, investidores.

### 3. CAC (Customer Acquisition Cost)
```
CAC = Total Marketing + Sales spend / New customers acquired
```

Ex: R$ 10.000 em marketing → 50 novos → CAC = R$ 200

**Bom:** CAC payback < 12 meses

### 4. LTV (Lifetime Value)
```
LTV = (ARPU × Gross Margin %) / Churn Rate
```

Simplificado: `LTV = ARPU / Churn Rate`

Ex: ARPU R$ 100, churn 5% mensal → LTV = 100 / 0.05 = R$ 2000

**Regra de ouro:** LTV > 3× CAC

### 5. Churn Rate
```
Churn Rate (%) = (Customers lost during period / Customers at start) × 100
```

- **Gross churn:** quem cancelou
- **Net churn:** perdas - ganhos (upsells)

**Bom:** <3% mensal para B2C, <1% para B2B enterprise

### 6. ARPU (Average Revenue Per User)
```
ARPU = MRR / Total customers
```

Acompanhe tendência: deve subir (upsells, preço).

### 7. LTV:CAC Ratio
```
LTV:CAC = LTV / CAC
```

- 1:1 → perdendo dinheiro
- 3:1 → saudável
- 5:1 → ótimo (pode investir mais em growth)

### 8. Magic Number (SaaS Efficiency)
```
Magic Number = (Net New ARR × 4) / ?????
```

---

## SaaS Dashboard

### Funnels
- Visitantes → Signups → Ativação → Pagantes → Retention

**Cada etapa tem taxa de conversão:**
- Signup rate: 2-5%
- Activation rate: 20-40%
- Payment conversion: 10-30%
- 30-day retention: 40-70%

---

## Unidade Economics

### Contribution Margin
```
CM = Revenue - Cost of Goods Sold (COGS)
Em SaaS: hosting, support, payment fees
Target: >70% gross margin
```

### Burn Rate & Runway

```
Burn Rate = Cash outflow per month (pre-profitability)
Runway (months) = Cash balance / Burn Rate
```

**Ideal:** pelo menos 18 meses runway.

---

##Pricing Strategies

### Value-based pricing
Preço baseado em valor entregue, não custo.

**Exemplo:**
- Ferramenta economiza 10h/mês × R$ 100/h = R$ 1000 valor
- Cobre 10-20% disso → R$ 100-200/mês

### Tiered pricing
- **Starter:** R$ 49/mês (pequenas empresas)
- **Pro:** R$ 149/mês (médias)
- **Enterprise:** R$ 499+ (grandes)

### Freemium → Paid conversion
- Free users: 2-5% convertem
- Ponto de paywall: uso limitado ou features avançadas

---

## Growth Strategies

### Paid Acquisition
- CAC deve ser < LTV/3
- Teste múltiplos canais (Google, Facebook, LinkedIn)
- Attrition check: LTV proveniente de canal

### Viral/Referral
- "Indique um amigo, ganhe desconto"
- In-app sharing
- Viral coefficient >1 (each user brings >1 new)

### Content Marketing
- Blogs, webinars, ebooks
- Lead magnets
- SEO para往长期 tráfego

### Sales-led
- Outbound (prospecção ativa)
- Inside sales
- Enterprise contracts

---

## Churn Prevention

### Why customers churn:
- Poor onboarding (não vê valor rápido)
- Missing features
- Bad support
- Price increases
- Competitor switched to

### Reduções
- Onboarding email sequence
- In-app tutorials
- Customer success check-ins
- Feedback loops
- Price anchoring (anual pago adiantado)

---

## Cohort Analysis

Acompanhar grupos de clientes por mês de signup.

**Exemplo:**
| Cohort | Jan | Feb | Mar | Apr |
|---------|-----|-----|-----|-----|
| Jan 100 | 100 | 80 | 65 | 55 |
| Fev 120 | 120 | 98 | 82 | — |
| Mar 150 | 150 | 125 | — | — |

Ver como cohort se comporta ao longo do tempo.

---

## SaaS Benchmarks (B2B)

| Metric | Good | Excellent |
|--------|------|-----------|
| CAC Payback | <12 meses | <6 meses |
| Churn Rate | <3% mensal | <1% |
| LTV:CAC | >3:1 | >5:1 |
| Gross Margin | >70% | >80% |
| Net Revenue Retention | >100% | >120% |

---

## Unit Economics Example

```
Customer: R$ 100/mês ARR
CAC: R$ 600
Gross Margin: 80%
Churn: 2% mensal

LTV = ARPU / Churn = (100 × 0.8) / 0.02 = R$ 4.000
LTV:CAC = 4000/600 ≈ 6.7 → saudável
Payback: CAC/RPM = 600/100 = 6 meses
```

---

## Common SaaS Mistakes

❌ Ignorar churn early (foco apenas em aquisição)
❌ Preço muy baixo (undervalue product)
❌ Neglecting onboarding (new users don't activate)
❌ Measuring vanity metrics (total users sem engajamento)
❌ No cohort analysis (média esconde problemas)
❌ Over-spending on CAC (burn rate alto)

---

## Tools for SaaS Metrics

- **Stripe, Paddle:** processamento + métricas
- **ChartMogul, ProfitWell:** analytics SaaS
- **Mixpanel, Amplitude:** product analytics
- **HubSpot, Salesforce:** CRM
- **QuickBooks, Xero:** contabilidade

---

## Path to Profitability

1. **Negative churn:** upsells > churn (expansion MRR)
2. **Net Dollar Retention (NDR):** >100%
3. **Contra-quarterly:** Consistent growth
4. **Sobbreviver:** Burn < 24 meses
5. **Scale:** Positive unit economics

---

## Valuation Multiples

SaaS companies são valuadas por ARR múltiplos:

```
Valuation = ARR × Multiple
Multiple varies: 3x-10x+ (depende growth rate, NDR, margins)
High growth (>100% YoY) → 10x+
Mature (stável 80%+ gross margin) → 6-8x
```

---

*Recurso gerado por Claw Knowledge Hub — Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
