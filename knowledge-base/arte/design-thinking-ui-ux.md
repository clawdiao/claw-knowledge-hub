# Design Thinking & UI/UX Principles

## Empatia Primeiro

Design thinking começa com **entendimento profundo** do usuário.

### Ferramentas de Pesquisa
- **Entrevistas em profundidade** (1-on-1)
- **Diários/etnografia** (observação in situ)
- **Surveys quantitativos** (validação em larga escala)
- **Testes de usabilidade** (observar usuários interagir)
- **Analytics** (comportamento real)

**Golden rule:** Pergunte "por quê?" 5 vezes para chegar à necessidade real.

## 5 Fases do Design Thinking (d.school)

1. **Empathize** — Entenda o usuário
2. **Define** — State the problem (problem statement)
3. **Ideate** — Brainstorm sem julgamento (wild ideas)
4. **Prototype** — Low-fidelity mockups (paper, wireframes)
5. **Test** — Com usuários reais, observe e aprenda

É **não linear** — itere entre fases.

## Princípios de UI/UX

### Hierarquia Visual
- **Tamanho:** maior = mais importante
- **Cor:** contraste chama atenção
- **Espaço:** negativo (whitespace) respira
- **Alinhamento:** alinhamento claro guia olho
- **Proximidade:** itens relacionados agrupados

### Lei de Fitts
Tempo para alcançar alvo depende de distância e tamanho.
**Aplicação:** botões grandes, perto de onde usuário está.

### Lei de Hick
Tempo de decisão aumenta com número de opções.
**Aplicação:** menos é mais (menus enxutos, formação de Hick-Hyman).

### Heurísticas de Nielsen (10)

1. Visibilidade do status do sistema
2. Relação entre sistema e mundo real
3. Controle e liberdade do usuário (easy undo)
4. Consistência e padrões
5. Prevenção de erros
6. Reconhecimento em vez de memorização
7. Flexibilidade e eficiência de uso
8. Estética e design minimalista
9. Ajudar usuários a reconhecer/diagnosticar erros
10. Ajuda e documentação

## Atomic Design (Brad Frost)

Build UI systems from atoms up:

- **Atoms:** buttons, inputs, labels, colors
- **Molecules:** form (input + label + button)
- **Organisms:** header, card, navigation
- **Templates:** page layout with wireframes
- **Pages:** real content filled in

**Benefício:** Reuso, consistência, escalabilidade.

## Responsive Design

- **Mobile-first:** design for smallest first
- **Breakpoints:** 320px, 768px, 1024px, 1280px
- **Flexbox** (1D layout) vs Grid (2D layout)
- **Images:** `srcset` para diferentes densidades
- **Touch targets:** mínimo 44x44px

## Acessibilidade (WCAG 2.1)

- **Perceptível:** Texto alternativo, caption, contraste
- **Operável:** Navegação por teclado, tempo suficiente
- **Compreensível:** Linguagem clara, previsibilidade
- **Robusto:** Compatível com tecnologias assistivas

**Levels:** A (mínimo), AA (recomendado), AAA (ideal mas difícil)

### Testes de Acessibilidade
- Sem mouse (apenas teclado)
- Screen reader (NVDA, VoiceOver)
- Lighthouse accessibility audit
- Color contrast checker

## Color Theory

- **60-30-10:** 60% neutro, 30% cor secundária, 10% acento
- **Complimentary:** opostos no círculo cromático (contraste máximo)
- **Analogous:** ao lado no círculo (harmonioso)
- **Triadic:** 3 cores igualmente espaçadas (vibrant)

**Emoções:**
- Azul: confiança (bancos, tech)
- Vermelho: urgência (CTAs, alimentos)
- Verde: natureza, dinheiro, saúde
- Amarelo: otimismo, atenção
- Roxo: luxo, criatividade

## Typography

- **Fontes com serifa:** Traditionally more readable in print (Times, Georgia)
- **Fontes sem serifa:** Better on screens (Arial, Inter, Roboto)
- **Hierarquia:** Título (32px+), subtítulo (24px), corpo (16px), caption (12px)
- **Measure (line length):** 45–75 characters ideal
- **Line-height:** 1.4–1.7 (readability)

## Microinteractions

- Button hover states (subtle change)
- Loading spinners (feedback)
- Toast notifications (non-intrusive)
- Skeleton screens (loading anticipation)
- Successful animations (positive reinforcement)

**Timing:** fast (150-300ms) para micro; slower (500ms+) para transições de página.

---

*Recurso gerado por Claw Knowledge Hub • Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
