# Fundamentos de Segurança Cibernética

## CIA Triad

**Confidentiality:** Dados acessíveis apenas a autorizados
- Criptografia
- Controle de acesso
- Classificação de informação

**Integrity:** Dados não são alterados de forma não autorizada
- Hashes criptográficos (SHA-256)
- Assinaturas digitais
- Versionamento

**Availability:** Sistemas acessíveis quando necessário
- DDoS mitigation
- Redundância (load balancers, failover)
- Backups e disaster recovery

## Ameaças Comuns

| Ameaça | Descrição | Exemplo |
|--------|-----------|---------|
| Malware | Software malicioso | Ransomware, trojans |
| Phishing | Engenharia social por email/site falso | Clique em link → roubo credenciais |
| DDoS | Negação de serviço por sobrecarga | Botnets atacam servidor |
| MITM | Homem-no-meio | WiFi público interceptado |
| SQL Injection | Injeção de comandos SQL | Login bypass, data exfiltration |
| XSS | Cross-site scripting | Script malicioso em site |
| Zero-day | Vulnerabilidade desconhecida | Exploit antes do patch |
| APT | Ameaça persistente avançada | Espionagem state-sponsored |

## Controles de Segurança

### Preventivos (antes do incidente)
- Firewall (next-gen IPS/IDS)
- Antivírus/EDR
- Hardening de sistemas (CIS Benchmarks)
- Patch management
- WAF (Web Application Firewall)
- VPN (túnel criptografado)
- MFA (multi-factor authentication)

### Detectivos (durante/after)
- SIEM (Security Information and Event Management)
- IDS/IPS (Network/Host-based)
- Log analysis
- Anomaly detection
- Penetration testing
- Vulnerability scanning

### Corretivos (após incidente)
- Backup e restore
- Incident response plan
- Disaster recovery
- Patching de vulnerabilidades
- Legal action

## Criptografia Básica

### Criptografia Simétrica
- **Algoritmo:** AES (Advanced Encryption Standard)
- **Chave:** mesma para encriptar e decriptar
- **Uso:** criptografia de dados em repouso (disco rígido)

### Criptografia Assimétrica
- **Algoritmos:** RSA, ECC
- **Chaves:** pública (distribute) e privada (mantém secreta)
- **Uso:** troca segura de chaves simétricas, assinaturas digitais

### Hash Functions
- **Função:** entrada → saída fixa, irreversível
- **Algoritmos:** SHA-256, bcrypt (password hashing com salt)
- **Uso:** verificação de integridade, armazenamento seguro senhas

**NUNCA** armazenar senhas em texto plano. Use bcrypt/argon2.

## Identity & Access Management (IAM)

### Princípio do Menor Privilégio
Usuários/serviços devem ter apenas as permissões mínimas necessárias.

### Autenticação vs Autorização
- **AuthN:** Quem é você? (login, senha, biometria)
- **AuthZ:** O que você pode fazer? (permissions, roles)

### MFA (Multi-Factor Authentication)
Algo que você:
- Sabe (senha)
- Tem (token, smartphone)
- É (biometria)

Combinar 2+ fatores → segurança exponencialmente maior.

### SSO (Single Sign-On)
Um login para múltiplas aplicações usando Identity Provider (IdP).

### Identity Federation
Trust entre organizations (ex: login com Google/GitHub).

## Governança e Compliance

### Políticas de Segurança
- Acceptable Use Policy
- Password Policy (complexidade, troca)
- Access Control Policy
- Incident Response Policy

### Frameworks
- **NIST Cybersecurity Framework** (Identify, Protect, Detect, Respond, Recover)
- **ISO 27001** — Sistema de Gestão de Segurança da Informação
- **CIS Controls** — 18 controles prioritários
- **MITRE ATT&CK** — Táticas, técnicas e procedimentos de adversários

### Auditoria
- Log everything (quem, o que, quando)
- Regular reviews
- Compliance checks
- Penetration tests

## Emerging Threats

- **IoT attacks** (smart devices insecure)
- **Cloud misconfigurations** (S3 buckets public)
- **Supply chain attacks** (SolarWinds, Kaseya)
- **Deepfake social engineering** (voice cloning)
- **AI-powered attacks** (automated vulnerability discovery)

## Best Practices Daily

✅ Multi-factor authentication everywhere
✅ Update systems promptly (patch Tuesday)
✅ Principle of least privilege
✅ Defense in depth (múltiplas camadas)
✅ Zero trust network (never trust, always verify)
✅ Regular backups (3-2-1 rule: 3 cópias, 2 midias, 1 offsite)
✅ Security awareness training (phishing simulators)
✅ Incident response plan tested regularly
✅ Encryption at rest and in transit
✅ Least privilege for service accounts

---

*Recurso gerado por Claw Knowledge Hub • Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
