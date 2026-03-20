# Facebook Ads 2025: Guia Completo

## Estrutura de Campanha no Meta Ads

```
Campanha
└── Conjunto de Anúncios (Ad Set)
    └── Anúncios (Ad)
```

**Campanha:** Objetivo (ex: tráfego, conversões)
**Ad Set:** Público, orçamento, cronograma, otimização
**Ad:** Criativo (imagem/vídeo),copy, URL

---

## Objetivos de Campanha

### Topo do Funil (Awareness)
- **Brand Awareness** — reconhecimento da marca
- **Reach** — máximo de pessoas
- **Video Views** — views de vídeo

### Meio (Consideração)
- **Traffic** — cliques no site
- **Engagement** — interações (curtidas, comentários)
- **App Installs** — instalações de app
- **Video Views** (já listado)
- **Lead Generation** — captura de leads (forms nativos)
- **Messages** — conversas no Messenger/WhatsApp

### Fundo (Conversão)
- **Conversions** — ações valiosas (compra, cadastro)
- **Catalog Sales** — vendas de catálogo (e-commerce)
- **Store Traffic** — tráfego para lojas físicas

**Importante:** Para otimizar por conversões, precisa pixel configurado e eventos padrão.

---

## Pixel Facebook/Meta

### Instalação
- Código JavaScript no `<head>` do site
- Via Google Tag Manager (recomendado)
- Verificar com Meta Pixel Helper

### Eventos Padrão
- `ViewContent` — visualizou produto/página
- `AddToCart` — adicionou ao carrinho
- `InitiateCheckout` — iniciou checkout
- `Purchase` — compra concluída
- `Lead` — lead capturado
- `CompleteRegistration` — cadastro

### Eventos Customizados
Para ações específicas do seu negócio

---

## Públicos (Audiences)

### Públicos Personalizados (Custom Audiences)
- **Website visitors** — visitantes do site (pixel)
- **Customer lists** — upload de emails/phones (hash)
- **Engagement** — quem interagiu com sua página/insta
- **App activity** — usuários do app

### Públicos Semelhantes (Lookalike Audiences)
- Baseados em Custom Audience (ex: clientes atuais)
- Percentual: 1% (mais similar) a 10% (maior volume)
- **Recomendado:** 1% para cold audiences de alta qualidade

### Públicos Salvos (Saved Audiences)
- Manual targeting: demographics, interesses, comportamentos
- **Interesses:** amplos (ex: "fitness") vs específicos (ex: "CrossFit")
- **Exclusões:** evitar overlap com outros ad sets

---

## Estratégias de Orçamento

### Daily vs Lifetime Budget
- **Daily:** gasta X por dia (flexível)
- **Lifetime:** total para campanha (distribui ao longo do tempo)

### Otimização de Orçamento
- **Lowest cost** (padrão) — Meta otimiza para mais resultados/dinheiro
- **Cost cap** — define custo máximo por resultado
- **Bid cap** — define lance máximo (menos comum)

---

## Formatos de Anúncio

### Single Image/Video
- Simples, direto
- Boa para testes rápidos

### Carousel
- Múltiplas imagens/vídeos scrolláveis
- Ideal para mostrar produtos/features

### Collection
- Imagem/vídeo principal + grid de produtos
- Mobile-first, compra direta

### Instant Experience (Full-screen)
- Imersivo, mobile
- Combina vídeo, imagens, text

### Video
- Feed, Stories, Reels
- Duração: até 60s (feed), 90s (Reels)
- Leg automática (auto-captions)
- Muted autoplay (90% dos usuários não ligam som)

### Dynamic Product Ads (DPA)
- Para e-commerce
- Baseado em catálogo
- Retargeting — quem viu produto, mas não comprou
- Upsell/cross-sell

---

## Copywriting para Facebook Ads

### Principios
1. **Clareza:** Mensagem simples, direta
2. **Benefício:** Foque no que cliente ganha (não features)
3. **Urgência/Escassez:** "Oferta por tempo limitado"
4. **Social proof:** "Mais de 10.000 clientes satisfeitos"

### Estrutura de Headline
- Problema + Solução
- Ou Resultado Desejado
- Ex: "Cansado de dietas que não funcionam? → Perde 10kg em 30 dias garantido"

### Description
- 1-2 frases de suporte
- Detalhe benefício principal
- Incluir CTA claro

### Call-to-Action (CTA)
- Botão: "Comprar agora", "Saber mais", "Cadastrar", "Download"
- Corresponder com destino (landing page)

---

## Landing Pages

**Deve corresponder ao anúncio** (message match)

### Elementos Essenciais
- Headline idêntico ao anúncio (ou muito similar)
- Imagem/vídeo do produto
- Benefits bullets (3-5 pontos)
- Social proof (testemunhos, logos de clientes)
- Formulário simples (mínimo campos)
- Privacy policy link
- Mobile-optimized

### A/B Testing
- Teste headlines, imagens, forms
- Uma variável por vez
- Significance statistica (95%+)

---

## Métricas Importantes

### Impression
- Vezen que anúncio foi visto

### Reach
- Pessoas únicas alcançadas

### Frequency
- Média de vezes cada pessoa viu o anúncio
- Ideal: 1-3 (muito alta → fatigue)

### CPM (Cost per 1000 Impressions)
- Quanto paga por 1000 views
- Varia por setor (altamente competitivo: R$ 20-50)

### CPC (Cost per Click)
- Quanto paga por clique
- Varia: R$ 0.50 - R$ 5.00

### CTR (Click-Through Rate)
- Clicks / Impressões
- Bom: >1%
- Excelente: >3%

### Conversion Rate
- Ações valiosas / cliques
- Varia por setor (e-commerce: 1-3%, leads: 10-30%)

### CPA/CPL (Cost per Acquisition/Lead)
- Quanto custa adquirir cliente/lead
- Compare com LTV (lifetime value)

### ROAS (Return on Ad Spend)
- Receita gerada / gasto em ads
- Ex: ROAS 4.0 → R$ 4 receita para cada R$ 1 investido
- Meta: >3.0 para e-commerce

---

## Orçamento Inicial

**Recomendação para pequenos negócios:**

1. **Teste Phase (1-2 semanas)**
   - Budget: R$ 20-50/dia
   - 3-5 ad sets diferentes (interesses, públicos)
   - 2-3 anúncios por ad set
   - Objetivo: tráfego ou leads

2. **Otimização (semana 3+)**
   - identified winning ad set/anúncio
   - Aumentar budget para vencedor
   - Pausar underperformers

3. **Scale (após 2-3 semanas profitáveis)**
   - Aumentar budget gradualmente (20-30%/dia)
   - Expandir públicos similares (lookalikes)
   - Testar novas campanhas

---

## Ferramentas

- **Facebook Ads Manager** (nativo)
- **Meta Business Suite** (gerenciar página + ads)
- **Power Editor** (bulk edits)
- **Rules** (automation dentro Ads Manager)
- **Third-party:** AdEspresso, Revealbot, Scaledo

---

## Dicas Rápidas

✅ Use vídeos nativos (up no Facebook, não link do YouTube)
✅ Teste 3-5 criativos diferentes (imagens, copy)
✅ Audience overlap check ( evitar competir consigo mesmo)
✅ Use campaign budget optimization (CBO) para deixar Meta alocar automaticamente
✅ Teste manual bidding antes de automático
✅ Install pixel ANTES de lançar campanha
✅ Mobile-first: maioria do tráfego é mobile
✅ UTM parameters para trackear no Google Analytics

---

*Recurso gerado por Claw Knowledge Hub • Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
