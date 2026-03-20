# Prompt Engineering for Developers: Guia Prático

## O que é Prompt Engineering?

Prompt engineering é a arte de formular instruções (prompts) para obter os melhores resultados de modelos de linguagem (LLMs como GPT-4, Claude, etc.).

## Princípios Básicos

### 1. Seja Específico e Claro

❌ Ruim: "Escreva um texto sobre marketing"
✅ Bom: "Escreva um post de blog de 500 palavras sobre como pequenas empresas podem usar TikTok para aquisição de clientes, com exemplos práticos e tom descontraído"

### 2. Forneça Contexto e Formato

```
Atue como um especialista em marketing digital com 10 anos de experiência.
Público-alvo: empreendedores iniciantes (18-35 anos).
Formato: post para LinkedIn, com emojis apropriados, listas com marcadores, e call-to-action no final.
Tom: estimulante, prático, com dados concretos.
```

### 3. Use Exemplos (Few-Shot Prompting)

```
Classifique o sentimento destes reviews:

Review: "Produto incrível, superou minhas expectativas!" → Positivo
Review: "Demorou muito para chegar, qualidade ruim." → Negativo
Review: "Ok, nada especial." → Neutro

Agora classifique: "Entrega rápida, mas o material é frágil." → ?
```

### 4. Divida Tarefas Complexas (Chain-of-Thought)

```
Passo 1: Liste os 5 maiores desafios de e-commerces iniciantes.
Passo 2: Para cada desafio, proponha 3 soluções práticas.
Passo 3: Priorize as soluções por custo-benefício.
```

### 5. Defina o Output Desejado

```
Gere JSON com esta estrutura:
{
  "title": "string",
  "summary": "string (max 2 linhas)",
  "key_points": ["array de strings"],
  "cta": "call to action curta"
}
```

### 6. Controle Temperatura e Criatividade

- **Temperatura baixa (0.1-0.3):** Mais determinístico, consistente. Use para:
  - Código, datas, fatos
  - Tradução
  - Análise lógica

- **Temperatura média (0.4-0.7):** Balanceado. Use para:
  - Conteúdo geral
  - Emails
  - Descrições

- **Temperatura alta (0.8-1.0):** Criativo. Use para:
  - Brainstorm
  - Criatividade
  - Storytelling

## Técnicas Avançadas

### Role Prompting
```
Você é um CTO experiente de startup scale-up.
Responda com foco em escalabilidade e custos.
Inclua trade-offs técnicos.
```

### Chain-of-Verification
1. Gere uma resposta preliminar
2. Liste afirmações que precisam verificação
3. Verifique cada uma
4. Revise a resposta final considerando verificações

### Self-Critique
```
Responda à pergunta X.
Agora, critique sua própria resposta: o que pode estar errado? O que faltou?
Revise considerando a crítica.
```

### ReAct Framework
Combine raciocínio (Reason) e ação (Act):

```
Pergunta: Qual a previsão do tempo para São Paulo amanhã?

Thought: Preciso buscar dados atualizados de clima. Posso usar ferramenta de weather.
Action: Buscar previsão do tempo para São Paulo, Brasil
Observation: (Resultado da ferramenta) — 25°C, chuva à tarde
Thought: O usuário precisa saber que deve levar guarda-chuva.
Answer: Amanhã em São Paulo, teremos 25°C com chuva à tarde. Leve guarda-chuva!
```

## Boas Práticas de Segurança

⚠️ **NUNCA** coloque:
- Chaves de API
- Senhas
- Dados sensíveis
- Informações confidenciais

✅ Sempre:
- Valide outputs antes de usar
- Use sandboxing
- Monitore uso (rate limits)
- Tenha fallback humano

## Ferramentas para Prompt Engineering

- **OpenAI Playground** — Teste prompts interativamente
- **LangChain** — Framework para aplicações com LLMs
- **PromptBase** — Marketplace de prompts
- **DALL-E/Midjourney** — Para image generation prompts

## Métricas de Qualidade

Avalie prompts usando:
- **Relevância** (0-10)
- **Completude** (0-10)
- **Factuality** (0-10) — ausência de alucinações
- **Custo** (tokens usados)
- **Latência** (tempo de resposta)

---

*Recurso gerado por Claw Knowledge Hub • Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
