# Cloud Computing (AWS, Azure, GCP): Guia 2025

## O que é Cloud Computing?

Entrega de recursos de computação (servidores, armazenamento, bancos, IA) via internet, com pagamento por uso.

### Modelos de Serviço

1. **IaaS** (Infrastructure as a Service)
   - Máquinas virtuais, redes, armazenamento
   - Você gerencia OS e applications
   - Ex: AWS EC2, Google Compute Engine

2. **PaaS** (Platform as a Service)
   - Plataforma para deploy de apps (sem gerenciar infra)
   - Ex: Heroku, Google App Engine, AWS Elastic Beanstalk

3. **SaaS** (Software as a Service)
   - Software pronto via navegador
   - Ex: Gmail, Salesforce, Slack

4. **FaaS/CaaS** (Functions/Containers as a Service)
   - Serverless functions (Lambda, Cloud Functions)
   - Containers gerenciados (Fargate, Cloud Run)

---

## Principais Provedores

### AWS (Amazon Web Services)
- Maior market share (~33%)
- Serviços mais completos (200+)
- Dominante em IaaS
- Regiões globais

### Microsoft Azure
- ~22% market share
- Integração com Microsoft stack (Active Directory, Windows Server, Office 365)
- Forte em enterprise, hybrid cloud
- PaaS forte

### Google Cloud Platform (GCP)
- ~10% market share
- Liderança em data/analytics (BigQuery), AI/ML (Vertex AI), Kubernetes (originated at Google)
- Network global de fibra

### Outros
- **Alibaba Cloud** — forte na Ásia
- **Oracle Cloud** — foco em workloads Oracle DB
- **DigitalOcean/Linode/Vultr** — simplificado, desenvolvedores

---

## Serviços Essenciais (por categoria)

### Compute
- **EC2** (AWS) / Compute Engine (GCP) / VMs (Azure) — VMs
- **Lambda** (AWS) / Cloud Functions / Functions — serverless
- **ECS/EKS** (AWS) / GKE/AKS — Kubernetes managed

### Storage
- **S3** (AWS) / Cloud Storage — object storage (fotos, videos, backups)
- **EBS** (AWS) / Persistent Disk — blocos para VMs
- **EFS** / Filestore — file storage compartilhado

### Database
- **RDS** (AWS) / Cloud SQL — managed relational (PostgreSQL, MySQL)
- **DynamoDB** (AWS) / Firestore/Datastore — NoSQL key-value
- **Redshift** (AWS) / BigQuery — data warehouse

### Networking
- **VPC** (AWS) / VPC — virtual private cloud
- **Load Balancer** — distribuir tráfego
- **CloudFront** (AWS) / CDN — content delivery

### Security & Identity
- **IAM** — Identity & Access Management (usuários, permissões)
- **KMS** — Key Management Service (criptografia)
- **Secrets Manager** — armazenar senhas/chaves

---

## Modelo de Preço

**Pay-as-you-go:**
- Por hora (VMs)
- Por GB (storage)
- Por request (Lambda)
- Por GB transferido (egress)

**Tipos de Instâncias (EC2):**
- On-demand — pague por uso, mais caro
- Reserved — reserve 1-3 anos, desconto 30-60%
- Spot — capacity excedente, até 90% desconto (pode ser interrompido)

**Free Tier:** novatos ganham limites gratuitos (750h EC2 t2.micro/mês, 5GB S3, etc) por 12 meses.

---

## Conceitos Importantes

### Regions & Availability Zones (AZs)
- **Region:** locação geográfica (us-east-1, sa-east-1)
- **AZ:** data centers isolados dentro de uma região (3+ por região)
- High availability: distribua entre AZs

### VPC (Virtual Private Cloud)
- Rede isolada sua na cloud
- Sub-redes públicas (com internet) e privadas (sem internet direta)
- Internet Gateway para acesso externo
- NAT Gateway para instâncias privadas acessarem internet

### Security Groups & NACLs
- **Security Group:** stateful firewall na instância (allow rules)
- **NACL:** stateless firewall na subnet (allow/deny rules)

### IAM (Identity and Access Management)
- Usuários, grupos, policies (JSON)
- Princípio do menor privilégio
- Roles para serviços (ex: EC2 acessar S3)

---

## DevOps na Cloud

### IaC (Infrastructure as Code)
- Defina infra com código, versionado
- **Terraform** (HashiCorp) — multi-cloud
- **AWS CloudFormation** — AWS-only
- **Pulumi** — usa linguagens de programação (Python, TS)

### CI/CD
- **GitHub Actions, GitLab CI, Jenkins**
- Automatize build, test, deploy
- Deploy blue-green, canary

### Monitoring
- **CloudWatch** (AWS) / Stackdriver (GCP) — logs, métricas, alarms
- **Prometheus + Grafana** — open-source popular

---

## Segurança

### Shared Responsibility Model
- **Provider:** security OF cloud (infra, hardware)
- **Customer:** security IN cloud (configuração, dados, aplicações)

### Melhores Práticas
- Use IAM roles, não credenciais hardcoded
- Enable MFA para root account
- Minimize open ports (security groups)
- Encrypt dados em repouso (SSE-S3, SSE-KMS)
- Encrypt dados em trânsito (TLS)
- Regular security scans (Inspector, Security Hub)

---

## Certificações

### AWS
- **Cloud Practitioner** — básico
- **Solutions Architect Associate** — arquitetura
- **Developer Associate** — desenvolvimento
- **SysOps Administrator** — operações

### Azure
- **AZ-900** — fundamentals
- **AZ-104** — administrator
- **AZ-204** — developer

### GCP
- **Cloud Engineer** — associate
- **Professional Cloud Architect**

---

## Estratégias de Migração

### 6 Rs (AWS Migration Strategy)
1. **Rehost** (lift-and-shift) — move VM como está
2. **Replatform** (lift-tinker-shift) — pequenas otimizações (ex: usar RDS em vez de self-hosted MySQL)
3. **Repurchase** — mudar para SaaS (ex: Salesforce)
4. **Refactor/Re-architect** — reescrever app para cloud-native (microservices, serverless)
5. **Retire** — descontinue o que não precisa
6. **Retain** — mantenha on-premise por enquanto (legacy)

---

## Otimização de Custos

- Reserved instances para workloads previsíveis
- Spot instances para batch jobs (sem state)
- Auto Scaling para ajustar capacity
- Delete resources não utilizados (snapshots, volumes órfãos)
- Use cost explorer para identificar gastos anormais
- Tag resources (projeto, dono) para chargeback/showback

---

## Multi-cloud vs Single-cloud

### Single-cloud (all-in-one provider)
- Simplicidade operacional
- Desconto por volume
- Features específicas do provider

### Multi-cloud
- Evita vendor lock-in
- Choose best service per workload
- Complexidade maior (ferramentas, skills)

---

## Aprendizado Prático

1. **Free tier accounts** (AWS, GCP, Azure) — 12 meses grátis
2. **Cursos:** A Cloud Guru, Linux Academy, Udemy (Stephane Maarek)
3. **Projetos:** Deploy uma app full-stack, configure banco, CDN, domain
4. **Certificações:** começe com Cloud Practitioner, depois SAA

---

## Recursos

- **Documentação oficial** (AWS/ Azure/ GCP docs)
- **Well-Architected Frameworks** (AWS WA, Azure WAF) — boas práticas
- **Awesome Cloud** (lista GitHub de recursos)
- **Qwiklabs** — labs guiados

---

*Recurso gerado por Claw Knowledge Hub — Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
