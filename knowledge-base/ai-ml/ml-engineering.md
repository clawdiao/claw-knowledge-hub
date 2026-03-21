# Machine Learning Engineering: Processo Completo

## O que faz um ML Engineer?

Transforma problemas de negócio em soluções de ML:
1. Entende requirements
2. Coleta/limpa dados
3. Treina modelos
4. Deploy em produção
5. Monitora e mantém

---

## Data Pipeline

### Coleta de Dados
- APIs (REST, GraphQL)
- Databases (SQL/NoSQL)
- Arquivos (CSV, JSON, Parquet)
- Streaming (Kafka, Kinesis)
- Web scraping (se legal)

### Data Quality
- Missing values (imputação)
- Outliers (detectar e tratar)
- Duplicate rows
- Type casting
- Feature consistency

### Data Versioning
- DVC (Data Version Control)
- LakeFS
- Keep raw data immutable
- Store transformations as code

---

## Feature Engineering

### Tipos de Features
- **Numerical:** idade, preço, distância
- **Categorical:** cidade, produto, sexo
- **Text:** reviews, descrições
- **Date/time:** timestamp → dia da semana, mês, hora
- **Geospatial:** lat/lon → cidade, distância até ponto

### Técnicas
- **Scaling:** StandardScaler, MinMaxScaler, RobustScaler
- **Encoding:** One-Hot, Label, Target encoding
- **Binning:** discretizar contínua
- **Interactions:** multiplicar features (x1 * x2)
- **Polynomial features:** gerar cruzamentos
- **Time-based:** lag features, rolling averages

### Feature Stores
- Centralizado (Feast, Tecton, Hopsworks)
- Reuso entre times
- Versioning de features
- online/offline serving

---

## Model Selection

### Baseline Model
Sempre comece com modelo simples:
- Classificação: Logistic Regression
- Regressão: Linear Regression
- Comparação: mais complexo deve superar baseline

### Modelos Comuns

**Tabular:**
- Gradient Boosting (XGBoost, LightGBM, CatBoost) — dominate Kaggle
- Random Forest
- Neural Networks (se dados grandes)

**Text/NLP:**
- BERT, RoBERTa (transformers)
- TF-IDF + Linear models (baseline)
- Embeddings (Word2Vec, FastText)

**Imagem:**
- CNNs: ResNet, EfficientNet, ViT
- Pre-trained weights (ImageNet) + fine-tuning

**Séries temporais:**
- Prophet (Facebook)
- ARIMA
- LSTM/GRU (se dados suficientes)

---

## Training Strategies

### Train/Validation/Test Split
- 60/20/20 ou 70/15/15
- Stratified split para classificação desbalanceada
- Time series: não shuffle (keep temporal order)

### Cross-Validation
- K-Fold (K=5 ou 10)
- TimeSeriesSplit (para séries)
- GroupKFold (grupos não devem cruzar folds)

### Hyperparameter Tuning
- **Grid Search:** exaustivo, só para poucos params
- **Random Search:** mais eficiente
- **Bayesian Optimization:** Hyperopt, Optuna
- **Automated ML:** AutoGluon, H2O, TPOT

---

## Evaluation Metrics

### Classificação
- **Accuracy** — balanceado
- **Precision/Recall** — quando classes desbalanceadas
- **F1-score** — harmonica
- **ROC-AUC** — ranking quality
- **Log Loss** — probabilísticas

### Regressão
- **MAE** — erro médio absoluto (interpretável)
- **MSE/RMSE** — penaliza erros grandes
- **R²** — variância explicada

### Séries temporais
- **MAPE** — erro percentual
- **SMAPE** — symmetric MAPE
- **RMSE**

---

## Model Interpretability

### Por que o modelo tomou essa decisão?

**Global:**
- Feature importance (tree models)
- SHAP values (model-agnostic)
- Partial dependence plots

**Local:**
- LIME (local surrogate)
- SHAP (local explanations)
- Counterfactuals: "what if" scenarios

### Ferramentas
- SHAP (shap library)
- LIME
- ELI5
- InterpretML

---

## Deployment Patterns

### Batch Inference
- Processa volume periodicamente (daily, hourly)
- Prediction on historical data
- Use: recommendation systems, fraud scoring batch

### Real-Time (Online)
- API endpoint querecebe request e retorna prediction instantaneamente
- Use: authentication, real-time bidding

### Edge Deployment
- Modelo no dispositivo (mobile, IoT)
- TensorFlow Lite, Core ML, ONNX Runtime
- Vantagem: latency baixo, privacidade

---

## MLOps

### Versioning
- **Code:** Git
- **Data:** DVC, lakeFS
- **Models:** MLflow, Weights & Biases, model registry
- **Config:** OmegaConf, Hydra

### CI/CD para ML
- Testes de código + testes de dados (schema validation)
- Treinar modelo em staging
- Avaliar métricas (não regridir)
- Deploy se passar
- Rolling back se degradar

### Monitoring
- **Data drift:** distribuição de entrada mudou
- **Concept drift:** relação X→y mudou
- **Performance degradation:** métricas cair
- **System metrics:** latency, error rate, throughput

Ferramentas:
- Evidently AI (drift detection)
- Prometheus + Grafana (system)
- WhyLabs (observabilidade)

### Orchestration
- **Airflow:** DAGs de pipelines
- **Prefect:** moderno, Pythonic
- **Kubeflow:** em Kubernetes
- **Metaflow:** Netflix

---

## Serving Models

### Options
- **REST API:** FastAPI/Flask + modelo carregado
- **TensorFlow Serving:** TF otimizado
- **TorchServe:** PyTorch
- **ONNX Runtime:** multi-framework
- **Seldon Core:** K8s, advanced features (AB测试, canary)
- **KServe:** Kubernetes native

### Otimização
- **Quantization:** float32 → int8 (menor, mais rápido)
- **Pruning:** remover neurônios/connections pouco importantes
- **Distillation:** train pequeno para imitar grande
- **Compilation:** TVM, TensorRT

---

## Scalability

### Horizontal Scaling
- Load balancer → múltiplas instâncias do modelo
- Stateless prediction service
- Use container orchestration (K8s)

### Batch vs Real-time tradeoff
- Batch: mais throughput, latency alto
- Real-time: latency baixo, custo por request

### Caching
- Cache predictions para requests frequentes
- Redis/Memcached
- Reduz custo e latency

---

## Security in ML

### Data Poisoning
- Validate data sources
- Monitor anomalias no treino

### Model Theft
- Protect model artifacts (encryption)
- API rate limiting

### Adversarial Examples
- Inputs projetados para enganar modelo
- Detection: adversarial training
- Robust models (defenses)

---

## automl

Use AutoML quando:
- Dados pequenos/moderados
- Equipe pequena
- Prototipagem rápida

Ferramentas:
- H2O AutoML
- AutoGluon
- TPOT
- Google Cloud AutoML

Limitações: less control, may not match hand-tuned model.

---

## Career Path

### Junior ML Engineer
- Data preprocessing
- Train baseline models
- Evaluation
- Assist senior em deploy

### Mid-level
- Own end-to-end projects
- Feature engineering
- Hyperparameter tuning
- Simple deployments

### Senior
- System design (ML architecture)
- MLOps implementation
- Mentoring juniors
- Research papers (keep up)

### Lead/Principal
- Multiple project leadership
- Cross-team collaboration
- Technical strategy
- Innovation

---

## Learning Path

1. **Math:** linear algebra, calculus, probability, stats
2. **Programming:** Python, NumPy, Pandas
3. **ML fundamentals:** scikit-learn (supervised, unsupervised)
4. **Deep learning:** PyTorch/TensorFlow
5. **MLOps:** Docker, Kubernetes, CI/CD, monitoring
6. **Cloud:** AWS/GCP/Azure ML services
7. **Projects:** Kaggle → own projects → production

---

## Resources

- **Books:** "Hands-On Machine Learning" (Aurélien Géron), "Machine Learning Yearning" (Andrew Ng)
- **Courses:** Andrew Ng (Coursera), fast.ai, DeepLearning.AI
- **Practice:** Kaggle competitions, open-source projects
- **Research:** arXiv, paperswithcode

---

*Recurso gerado por Claw Knowledge Hub — Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
