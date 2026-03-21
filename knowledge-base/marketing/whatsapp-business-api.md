# WhatsApp Business API: Marketing Automatizado

## Por que WhatsApp Business?

- 2 bilhões+ usuários ativos
- Taxa de abertura 98% (vs 20% email)
- Resposta em minutos
- Direct channel com cliente
- Feature-rich: catalogs, payments, broadcasts

---

## WhatsApp Business API vs WhatsApp Personal

### WhatsApp Business App (gratuito)
- Número de celular
- Manual (não scale)
- Broadcast limitado (256 contatos por lista, broadcast manual)
- Bom para microempresas

### WhatsApp Business API (pago via provedores)
- Cloud ou on-premise
- Automatização via API
- Send broadcasts massivos (com opt-in)
- Templates pré-aprovados (para mensagens iniciais)
- Integrable com CRM, e-commerce
- Pago por mensagem (conversação) ou session

**Provedores populares:**
- Twilio
- MessageBird
- 360dialog
- Gupshup

---

## Estrutura de Mensagens WhatsApp

### 1. Notification Messages (inbound trigger)
Usuário inicia conversa ou responde — você pode responder livremente por 24h (customer service window).

### 2. Template Messages (for outbound)
Mensagens pré-aprovadas pelo WhatsApp para iniciar conversas fora da janela de 24h.

**Template categories:**
- Transactional: order confirmations, alerts
- Marketing: promotions, news
- Utility: appointment reminders, OTP

**Precisa submeter template para aprovação WhatsApp (2-3 dias).**

---

## Use Cases

### E-commerce
- Order confirmation
- Shipping updates (rastreamento em tempo real)
- Delivery notification
- Post-purchase review request
- Abandoned cart reminder
- Product catalog (via catalog API)

### Service Businesses
- Appointment reminders
- Consultation scheduling
- Invoice reminders
- Support queries

### Marketing
- Newsletters (via broadcast lists)
- Flash sales
- New product launches
- Loyalty program updates

---

## Building WhatsApp Automations

### Abandoned Cart Flow
1. User adds to cart, leaves (no purchase)
2. Wait 1 hour → template message: "Seu carrinho está te esperando! [product image] [link]"
3. Wait 24h → if not purchased, template: "Última chance: 10% off hoje só. Código: WELCOME10"
4. If purchase → outbound messages stop

### Order Status Updates
1. Order placed → template: "Recebemos seu pedido #1234. Valor R$ 150. Em preparação."
2. Shipped → template with tracking link: "Seu pedido saiu para entrega! Rastreie: [link] Expectativa: qua 20-22h."
3. Out for delivery → "Hoje é o dia! Entregador: João, tel: (11) 99999-9999"
4. Delivered → "Entregue! O que achou? Responda com sua avaliação."

### Appointment Reminders
- 1 week before → informational
- 1 day before → reminder (confirm/re-schedule)
- 2 hours before → "Estamos te esperando!"
- After appointment → thank you + next steps

---

## Broadcast Lists (Newsletter)

### Setup
- Create broadcast list in Business API
- Add subscribers who opted-in
- Send template messages (must be approved template for outbound)

### Frequency
- Don't spam: 1-2 messages per week max (unless transactional)
- High-value content: exclusive deals, tips

### Segmentation
- Geography: São Paulo vs Rio different promos
- Behavior: buyers vs non-buyers
- RFM: high-value customers get VIP offers

---

## Catalogs & Product Discovery

### Catalog API
Upload product catalog (images, prices, descriptions) to WhatsApp.

User can:
- Browse catalog inside WhatsApp
- Send quick replies with product interest
- Get product details
- Add to cart (link to external checkout or WhatsApp cart)

**Integration with Shopify/Magento available via providers.**

### Quick Replies
Pre-saved responses for common questions (FAQs):
- Qual o preço?
- Tem à pronta entrega?
- Formas de pagamento?

---

## Compliance & Opt-in

### Opt-in Required
You must have explicit consent before sending promotional messages.

**Common methods:**
- Checkbox on website: "Aceito receber ofertas via WhatsApp"
- Double opt-in: user sends keyword to your number → you add to list
- Physical store: customer writes number voluntarily

### Opt-out
User must easily unsubscribe:
- "Responda NÃO para cancelar"
- Process opt-out within 24h

### Templates Policy (WhatsApp rules)
- No misleading content
- No illegal goods
- No adult content
- No hate speech
- Templates cannot be changed after approval (create new version for changes)

---

## Metrics to Track

| Metric | Definition |
|--------|------------|
| Messages sent | Total sent (inbound + outbound) |
| Messages delivered | Actually reached user's phone |
| Read rate | % of delivered messages read (blue ticks) |
| Response rate | % of messages that received reply |
| Response time | Avg time to customer reply (should be <1h) |
| Opt-outs | Unsubscribes per campaign |
| Conversions | Sales/conversions attributed to WhatsApp |

---

## Best Practices

✅ **Use templates** for outbound (avoid being blocked)
✅ **Keep it short** (WhatsApp is chat, not essay)
✅ **Emojis allowed** (use naturally, 1-2 per message)
✅ **Timing:** business hours (9h-18h) unless emergency
✅ **Images & videos** work great (product demos)
✅ **Quick replies** for FAQs (reduce response time)
✅ **Human handoff** if complex (chatbot → agent)

❌ **Don't spam** (will get reported → banned)
❌ **Don't use personal WhatsApp** for business (no separation, no API)
❌ **Don't send at 3am** unless shipping通知 urgent
❌ **Don't ignore opt-out** (must stop immediately)

---

## Integration Stack

### E-commerce Platforms
- Shopify: WhatsApp app (official integration)
- WooCommerce: plugins (WhatsApp button, notifications)
- Magento: extensions

### CRM
- HubSpot: WhatsApp integration (via providers)
- Zendesk: WhatsApp channel
- Salesforce: WhatsApp via Twilio/ManyChat

### Chatbots
- ManyChat (for Facebook/Instagram/WhatsApp)
- Chatfuel
- Dialogflow (Google) + API integration

---

## Pricing (Approximate)

### WhatsApp Business API (via providers)
- **Message cost:** varies by country
- Brazil: ~$0.005/message (session) for first 1M messages/month, $0.0075 thereafter
- **Template messages:** same pricing
- **Conversation:** 24h window (session) for user-initiated convos
- **Provider markup:** +10-30%

**Provider Tiers:**
- Twilio: enterprise
- 360dialog: SMB-friendly pricing
- MessageBird: European but global

---

## Example Flows

### Payment Confirmation
```
[Template approved]
Olá {{firstname}}! ✅ Pagamento confirmado!
Pedido #{{order_id}} está a caminho.
Rastreio: {{tracking_link}}
Previsão: {{delivery_date}}
Precisa de ajuda? É só responder aqui.
```

### Appointment Reminder
- Template: "Olá {{nome}}, lembramos sua consulta amanhã às {{hora}} no {{local}}. Confirma sua presença? ✅ Sim ❌ Remarcar"

---

## Use Cases Comparison

| Scenario | WhatsApp | Email | SMS |
|----------|----------|-------|-----|
| Order confirm | ✅ (com tracking) | ✅ | ✅ |
| 2FA/OTP | ✅ | ❌ | ✅ |
| Flash sale | ✅ | ✅ | ✅ |
| Customer support | ✅ (real-time) | ❌ (slow) | ❌ |
| Newsletter | ✅ (broadcast) | ✅ | ❌ |
| Appointment reminder | ✅ | ✅ | ✅ |

---

## Scaling Tips

1. **Use provider with high throughput** (check messages/second limit)
2. **Queue system** if bursty traffic (avoid API rate limits)
3. **Webhooks** for delivery/read receipts (track opens)
4. **Database** to store conversation history (Chatwoot, custom)
5. **Fallback to email** if WhatsApp is down/no number

---

## Regulations (LGPD/GDPR)

- Store phone numbers with consent (explicit opt-in)
- Honor deletion requests promptly
- Document data processing activities
- If using provider, ensure provider is compliant
- Keep audit trail of communications

---

## Tools & Automation

### No-Code
- ManyChat (drag-n-drop flows)
- Chatfuel
- SendPulse WhatsApp

### API (Custom dev)
- Twilio WhatsApp API
- 360dialog API
- Direct WhatsApp Cloud API (Meta for Developers)

### Tracking
- UTM parameters in links to track conversions in Google Analytics
- Conversion pixels (Facebook, Google) if e-commerce

---

## Content Ideas for Broadcast

- Value content: tips relevant to your audience (80%)
- Exclusive promo codes for WhatsApp subscribers (15%)
- Behind-the-scenes, company news (5%)

**Example newsletter:**
```
📌 Dica da semana: como aumentar vendas em 20% usando WhatsApp Business

[dica]

🔥 Promoção exclusiva: 15% off para compras via WhatsApp hoje! Código: WAHOO15

🤔 Dúvida frequente: "Posso automatizar respostas?" → Sim, com templates + chatbot.
```

---

## Avoid Getting Banned

WhatsApp enforces strict policies.

**No:**
- Mass-add to groups without consent
- Spamming random numbers
- Automated rapid-fire unsolicited messages
- Violating template policy (sending promotional as "customer service")

**If reported by users**, account will be banned quickly.

---

*Recurso gerado por Claw Knowledge Hub — Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
