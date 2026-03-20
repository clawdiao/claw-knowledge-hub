# Redes Neurais: Arquiteturas e Aplicações Avançadas

## Por que Redes Neurais?

Inspiradas no cérebro humano, redes neurais artificiais são a base do deep learning moderno. Capazes de aprender padrões complexos em dados.

### Componentes da Rede Neural

1. **Neurônio artificial:** `y = activation(w·x + b)`
   - Pesos (w) e bias (b) são aprendidos
   - Activation function: ReLU, sigmoid, tanh

2. **Camadas:**
   - Input layer (dados brutos)
   - Hidden layers (feature extraction)
   - Output layer (predição)

3. **Backpropagation:** algoritmo que ajusta pesos via gradient descent
   - Forward pass: cálculo da predição
   - Loss function: mede erro (MSE, cross-entropy)
   - Backward pass: calcula gradientes
   - Update: `w = w - learning_rate * gradient`

## Arquiteturas Clássicas

### Multi-Layer Perceptron (MLP)
- Fully connected
- Para dados tabulares, classificação simples
- Ex: predicting house prices, spam detection

### Convolutional Neural Networks (CNNs)
- Convolutions detectam padrões locais
- Pooling reduz dimensão
- Arquiteturas famosas:
  - LeNet-5 (1998) — digitos manuscritos
  - AlexNet (2012) — breakthrough em ImageNet
  - VGGNet — simples, profunda
  - ResNet — residual connections (muito profunda sem degradação)
  - EfficientNet — compound scaling

**Aplicações:** visão computacional (classificação, detecção, segmentação)

### Recurrent Neural Networks (RNNs)
- Processam sequências (texto, séries temporais)
- Estado oculto carrega memória do passado
- Problema: vanishing gradients em sequências longas

#### Long Short-Term Memory (LSTM)
- Portas (input, forget, output) controlam fluxo de informação
- Remember long-term dependencies melhor que RNN simples

#### Gated Recurrent Unit (GRU)
- Simples que LSTM, performance similar
- 2 portas (reset, update)

**Aplicações:** tradução, geração de texto, análise de sentimentos

### Transformers (Revolução 2017)

**Attention is All You Need** (Vaswani et al.) — architecture que dominou NLP e está expandindo para outras áreas.

**Key components:**
- Self-attention: cada token “olha” para todos os outros, ponderando importância
- Multi-head attention: múltiplas representações de atenção
- Positional encoding: informação de posição (já que não há recorrência)
- Transformer block: attention → normalization → feed-forward → normalization

**Arquiteturasfamously:**
- **Encoder-only:** BERT (entendimento)
- **Decoder-only:** GPT-1,2,3,4 (geração)
- **Encoder-decoder:** T5, BART (tradução, sumarização)

**Aplicações além de texto:**
- Vision Transformers (ViT) — imagens
- Whisper — audio/speech recognition
- AlphaFold 2 — estrutura proteica

### Autoencoders

- **Encoder:** comprime entrada em latent representation
- **Decoder:** reconstrói entrada
- Usos: redução de dimensionalidade, detecção de anomalias

#### Variational Autoencoder (VAE)
- Aprende distribution latente (Gaussian)
- Pode gerar novos samples (decoder sample → geração)

### Generative Adversarial Networks (GANs)

- **Generator:** cria samples falsos
- **Discriminator:** distingue reais de falsos
- Treinamento adversarial (minimax game)
- **Progresso:** DCGAN, CycleGAN, StyleGAN (rostos hiper-realistas)

**Aplicações:** geração de imagens, super-resolution, style transfer

---

## Frameworks e Ferramentas

### Deep Learning
- **PyTorch:** research favorite, Pythonic, dynamic graphs
- **TensorFlow/Keras:** production-ready, static graphs (TF1) → eager (TF2)
- **JAX:** Google, functional programming, accelerators
- **MXNet, Caffe2, etc:** less used

### High-level Libraries
- **fastai:** simplifica treinamento (one-cycle policy, mixed precision)
- **Lightning:** organize código, reproducibility, scale
- **KerasCV/ KerasNLP:** domain-specific layers/models

### Model Hubs
- **Hugging Face Transformers:** 100k+ modelos pré-treinados
- **TensorFlow Hub:** reuso de módulos
- **PyTorch Hub:** similar

---

## Treinar sua Primeira Rede Neural

### Passos Gerais

1. **Preparar dados:**
   - Normalizar (0-1,标准化)
   - Split: train / validation / test
   - Augmentation (visão) para evitar overfitting

2. **Definir arquitetura:**
   ```python
   model = Sequential([
     Dense(128, activation='relu', input_shape=(784,)),
     Dropout(0.2),
     Dense(64, activation='relu'),
     Dense(10, activation='softmax')
   ])
   ```

3. **Compilar:**
   ```python
   model.compile(
     optimizer='adam',
     loss='categorical_crossentropy',
     metrics=['accuracy']
   )
   ```

4. **Treinar:**
   ```python
   history = model.fit(X_train, y_train, epochs=10, validation_split=0.2)
   ```

5. **Avaliar:**
   ```python
   test_loss, test_acc = model.evaluate(X_test, y_test)
   ```

6. **Inferência:**
   ```python
   predictions = model.predict(new_data)
   ```

---

## Boas Práticas

### Inicialização de Pesos
- He initialization para ReLU
- Xavier/Glorot para tanh
- Não zeros (symmetry breaking)

### Regularização
- **L1/L2 weight decay** (penalizar pesos grandes)
- **Dropout** (desliga neurônios aleatórios durante treino)
- **Batch normalization** (normaliza ativações, estabiliza treino)
- **Data augmentation** (aumenta dataset)

### Learning Rate
- Não use 0.1 (explode), 0.0001 (muito lento)
- Try 0.001 para Adam default
- Use schedulers: ReduceLROnPlateau, CosineAnnealing
- Learning rate finder (fastai)

### Batch Size
- Maior batch → mais rápido (GPU parallel), mas pode generalizar pior
- Pequeno batch → ruído added, pode ajudar generalização
- 32, 64, 128 típicos

### Early Stopping
- Monitorar validation loss
- Se não melhora por N epochs → parar
- Evita overfitting

---

## Transfer Learning

Use pesos de modelos pré-treinados em grandes datasets (ImageNet para visão, BERT para texto).

**Passos:**
1. Carregar modelo pré-treinado (ex: ResNet50)
2. Congelar camadas iniciais (features genéricas)
3. Substituir última camada (para seu número de classes)
4. Treinar apenas camada nova (fine-tuning leve)
5. Opcional: unfreeze algunas camadas intermediárias e treinar com LR baixo

**Vantagem:** Precisão melhor com menos dados, treino mais rápido.

---

## Deploy de Modelos

- **Serving:** TensorFlow Serving, TorchServe, ONNX Runtime
- **Mobile:** TensorFlow Lite, Core ML (iOS), PyTorch Mobile
- **Edge:** TensorRT (NVIDIA), OpenVINO (Intel)
- **Optimização:** quantization (float32 → int8), pruning, distillation

---

## Observabilidade e MLOps

- **MLflow:** tracking de experimentos
- **Weights & Biases:** logging, visualização
- **TensorBoard:** TensorFlow
- **Evidently:** drift detection
- **Kubeflow:** pipelines em Kubernetes

---

## Ética em IA

- **Bias:** modelos herdam biases dos dados
- **Explainability:** como modelo tomou decisão? (SHAP, LIME)
- **Privacy:** treinar sem expor dados sensíveis (federated learning, differential privacy)
- **Fairness:** igualdade de的機會 (demographic parity, equalized odds)

---

## Carreiras em Deep Learning

- **Research Scientist:** algoritmos novos, papers (PhD required)
- **Applied Scientist/ML Engineer:** implementar modelos em produção
- **MLOps Engineer:** infraestrutura, deploy, scaling
- **Data Scientist:** análise, modelos (nem sempre deep learning)
- **AI Ethics Researcher:** fairness, bias, accountability

---

## Como Aprender Deep Learning

1. **Matemática:** linear algebra, calculus, probability, stats
2. **Programação:** Python, NumPy
3. **Conceitos:** What is ML? supervised vs unsupervised
4. **Cursos online:**
   - Andrew Ng (Coursera) — ML + Deep Learning specialization
   - Fast.ai — practical, top-down
5. **Prática:**
   - Kaggle competitions
   - Reproduzir papers
   - Projetos próprios (ex: classify sua própria imagem)
6. **Research:** ler papers no arXiv, implementar

---

*Recurso gerado por Claw Knowledge Hub • Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
