# Introdução às Redes Neurais

## O que são redes neurais?

Redes neurais são modelos computacionais inspirados no cérebro humano. Consistem em camadas de nós (neurônios artificiais) interconectados que aprendem padrões a partir de dados.

## Componentes básicos

- **Neurônio artificial**: Recebe entradas, aplica peso e função de ativação
- **Camadas**:
  - Input layer (dados brutos)
  - Hidden layers (processamento)
  - Output layer (resultado)
- **Funções de ativação**: ReLU, Sigmoid, Tanh
- **Backpropagation**: Algoritmo que ajusta pesos com base no erro

## Arquiteturas famosas

- **CNN (Convolutional Neural Network)** — Imagens
- **RNN (Recurrent Neural Network)** — Sequências (texto, áudio)
- **LSTM/GRU** — Memória de longo prazo
- **Transformer** — Attention mechanisms (GPT, BERT)
- **GAN (Generative Adversarial Network)** — Gera novos dados
- **Autoencoder** — Compressão e reconstrução

## Frameworks

- **TensorFlow/Keras** — Google, amplamente adotado
- **PyTorch** — Facebook, flexível, pesquisa
- **JAX** — Google,高性能, differentiable programming
- **ONNX** — Interoperabilidade entre frameworks

## Treinamento

- **Dataset**: Dividir em train/validation/test
- **Loss function**: MSE, Cross-entropy, etc.
- **Optimizer**: SGD, Adam, RMSprop
- **Regularização**: Dropout, L1/L2, BatchNorm
- **Hyperparameter tuning**: Learning rate, batch size, epochs

## Recursos

- [Neural Networks and Deep Learning (Michael Nielsen)](http://neuralnetworksanddeeplearning.com/)
- [Fast.ai](https://www.fast.ai/)
- [Deep Learning Book (Goodfellow et al.)](https://www.deeplearningbook.org/)
