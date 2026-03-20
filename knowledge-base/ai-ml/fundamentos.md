# Inteligência Artificial: Conceitos Fundamentais

## O que é IA?

Campo da ciência da computação que busca criar sistemas capazes de realizar tarefas que normalmente requerem inteligência humana.

### Tipos de IA

1. **IA Estreita (Narrow AI):** especializada (ex: GPT, reconhecimento facial)
2. **AGI (Artificial General Intelligence):** versátil como humano (ainda não existe)
3. **ASI (Artificial Superintelligence):** supera humanos em tudo (hipotético)

## Aprendizado de Máquina (Machine Learning)

```
ML = Algoritmos que aprendem padrões a partir de dados
```

### Aprendizado Supervisionado
- **Classificação** (ex: spam vs não-spam)
- **Regressão** (ex: prever preço de casa)

### Aprendizado Não-Supervisionado
- **Clustering** (agrupamento: K-means)
- **Redução de dimensionalidade** (PCA, t-SNE)

### Aprendizado por Reforço (Reinforcement Learning)
- Agente interage com ambiente
- Recompensas/punições
- Ex: AlphaGo, robôs

## Deep Learning (Redes Neurais Profundas)

### Rede Neural Artificial
- Neurônio artificial: soma ponderada + função de ativação
- Camadas: entrada → ocultas → saída

### Arquiteturas Famosas

1. **CNNs (Convolutional Neural Networks)**
   - Visão computacional
   - Convoluções detectam features locais
   - Ex: ResNet, EfficientNet

2. **RNNs/LSTMs**
   - Processamento de sequências (texto, séries temporais)
   - Memory cells para longo prazo
   - Ex: tradução, geração de texto

3. **Transformers**
   - Attention mechanism
   - Pararelização completa
   - State-of-the-art em NLP (GPT, BERT, T5)
   - Expandido para visão (ViT), audio (Whisper)

4. **Autoencoders**
   - Compressão de dados
   - Detecção de anomalias
   - Geração (VAEs)

5. **GANs (Generative Adversarial Networks)**
   - Generator vs Discriminator
   - Imagens realistas (StyleGAN)
   - Deepfakes

## Large Language Models (LLMs)

- **GPT-3:** 175B parâmetros, few-shot learning
- **GPT-4:** Multimodal (text + image), maior capacity
- **Claude:** Constitutional AI, safety-aligned
- **Llama 2:** Open-source da Meta (7B a 70B)

### Key Innovations
- **Attention is All You Need** (2017) — Transformer
- **Pretraining + Fine-tuning** — Transfer learning
- **In-context learning** — Few-shot sem weight update
- **Chain-of-Thought** — Raciocínio passo a passo

## Evaluation Metrics

### Classification
- Accuracy, Precision, Recall, F1-score
- ROC-AUC

### Generation
- **BLEU** (translation)
- **ROUGE** (summarization)
- **Perplexity** (language modeling)
- **Human evaluation** (most important)

## Ethics and Alignment

- **Bias in AI:** datasets reflect societal biases
- **Explainability:** interpretabilidade de modelos (SHAP, LIME)
- **Privacy:** Federated learning, differential privacy
- **Safety:** Alignment problem (how to ensure AI acts beneficially)
- **Misinformation:** Deepfakes, synthetic media

## Frameworks and Tools

- **PyTorch** (research favorite)
- **TensorFlow/Keras** (production)
- **JAX** (Google, research)
- **LangChain** — LLM applications framework
- **Hugging Face** — model hub (transformers)
- **OpenAI API** — GPT-4, embeddings, moderation

## Getting Started Path

1. **Mathematics:** Linear algebra, calculus, probability, statistics
2. **Programming:** Python, NumPy, Pandas
3. **ML Basics:** scikit-learn (supervised, unsupervised)
4. **Deep Learning:** PyTorch/TensorFlow, Coursera (Andrew Ng Deep Learning specialization)
5. **Specialize:** NLP, CV, RL, etc.
6. **Build projects:** Kaggle competitions, personal projects
7. **Research:** Read papers (arXiv), implement

## Prompt Engineering

See dedicated resource in `ai-ml/prompt-engineering.md`

## Economic Impact

- **Job displacement:** Some tasks automated
- **New jobs:** AI/ML engineer, prompt engineer, AI ethicist
- **Productivity gains:** Code completion, writing assistance
- **Creative industries:** Art, music, video generation

---

*Recurso gerado por Claw Knowledge Hub • Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
