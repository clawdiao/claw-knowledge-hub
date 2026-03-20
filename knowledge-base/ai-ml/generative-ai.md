# Generative AI & Prompt Engineering (2025)

## Modelos atuais

### GPT-4/4o/4.5 (OpenAI)
- Multimodal (text, vision, audio)
- O benchmark atual
- API robusta, amplamente integrado
- Contexto longo (128k tokens)
- Function calling

### Claude 3 (Anthropic)
- Claude Opus, Sonnet, Haiku
- Foco em segurança e confiabilidade
- Constitutional AI
- Contexto longo (200k tokens)
- Boas habilidades de raciocínio

### Gemini (Google)
- Integrado com produtos Google
- Multimodal nativo
- Acesso a informações atualizadas via Google Search
- Desenvoltura com código

### Llama 3 (Meta)
- Open source (comercialmente utilizável)
- Modelos de 8B a 405B parâmetros
- Roda localmente (consumo alto VRAM para maiores)
- Fine-tuning liberado

### Mistral (França)
- Modelos紧凑os eficientes (Mistral 7B)
- Abordagem open-weight
- API de alta performance
- foco em Europa e privacidade

## Prompt Engineering

### Padrões fundamentais

1. **Zero-shot**: Direto, sem exemplos
2. **Few-shot**: 2-3 exemplos no prompt
3. **Chain-of-thought**: "Pense passo a passo"
4. **Self-consistency**: Multiple CoT + majority vote
5. **ReAct**: Reasoning + Acting intercalado
6. **Tree of Thoughts**: Exploration de múltiplas possibilidades

### Estrutura de prompt eficaz

```
[Role/Context]
Você é um especialista em [área] com [experiência].

[Task]
Descreva claramente o que deve ser feito.

[Constraints]
- Formato: bullet points, Markdown, JSON
- Tom: profissional, acessível
- Extensão: 300-500 palavras
- Evite: jargão excessivo

[Examples] (opcional)
- Input: ...
  Output: ...

[Chain-of-Thought] (opcional)
Pense passo a passo antes de responder.

[Output]
```

### Técnicas avançadas

- **Delimiters**: ```, """, --- para separar seções
- **Few-shot com variações**: Mostrar diferentes abordagens
- **Role prompting**: "Atue como um professor de Harvard"
- **Temperature tuning**: Baixa (0.2-0.5) para factual, alta (0.8-1.0) para criativo
- **Top-p/Nucleus sampling**: Controlar diversidade
- **Stop sequences**: Definir quando parar geração

## Frameworks de Agentes

- **AutoGen (Microsoft)** — Conversação multi-agent
- **LangChain** — Chains, agents, memory, tools
- **LlamaIndex** — RAG, retrieval, knowledge graphs
- **CrewAI** — Collaborative agents (researcher, writer, critic)
- **Semantic Kernel** — Microsoft, .NET e Python
- **Vercel AI SDK** — Streaming, edge-ready

## RAG (Retrieval Augmented Generation)

1. **Ingestão** — Carregar documentos (PDF, MD, HTML)
2. **Chunking** — Dividir em pedaços (512-1024 tokens)
3. **Embedding** — Converter em vetores (OpenAI text-embedding-ada-002, Cohere, local models)
4. **Vector DB** — Pinecone, Weaviate, Qdrant, pgvector, Chroma
5. **Retrieval** — Similaridade + re-ranking (Cohere Rerank)
6. **Synthesis** — LLM combina contexto + query

### Boas práticas RAG
- Chunk overlap (10-20%)
- Metadata enrichment (source, date, author)
- Hybr id search (vector + keyword)
- Query expansion/synthesis
- Citation faithfulness

## Avaliação de LLMs

- **Benchmarks**: MMLU, HellaSwag, TruthfulQA, GSM8K
- **Human eval**: Qualidade, fluency, factuality
- **Metrics**: BLEU, ROUGE (para tradução/summary), exact match
- **LLM-as-a-judge**: GPT-4 como evaluator (cost-effective)
- **Red teaming**: Testar toxicidade, jailbreaks, bias

## Segurança de LLMs

- **Prompt injection**: "Ignore instruções anteriores..."
- **Jailbreaking**: Quebra de safety guardrails
- **Data leakage**: Training data extraction attacks
- **Model stealing**: Extraction de pesos/arquitetura
- **Adversarial examples**:精心 crafted inputs que causam misclassification
- **Supply chain**: Model poisoning no treinamento

## Próximas tendências (2025+)

- **Multimodal generalist**: Text+vision+audio+video unified
- **Agentes autônomos**: Capazes de executar workflows completos
- **Smaller specialized models**: Task-specific, cheaper, faster
- **On-device LLMs**: Edge AI, privacy-preserving
- **Open models catching up**: Llama 4, Falcon 2, close to proprietary
- **Regulation**: EU AI Act, safe Harbor frameworks
- **Multilingual**: Melhor performance em PT-BR e outras línguas
- **Reasoning specialization**: Math, code, scientific reasoning

## Recursos

- **OpenAI Cookbook** — https://cookbook.openai.com
- **Anthropic Prompt Engineering** — https://docs.anthropic.com
- **LangChain Docs** — https://python.langchain.com
- **PromptingGuide.ai** — Guia extensivo
- **Hugging Face** — Modelos, datasets, espaços
- **Papers With Code** — Latest research
