# Web Application Security Fundamentals — OWASP Top 10

## Introdução

Segurança de aplicações web é CRÍTICA. A OWASP (Open Web Application Security Project) publica o Top 10, que lista as vulnerabilidades mais perigosas.

## OWASP Top 10 2025 (Preview)

### A01:2021 — Broken Access Control
**O que é:** Falhas que permitem a usuários acessarem recursos não autorizados.

**Exemplos:**
- Modificar URL para acessar `/admin` sem permissão
- Forçar bypass de parâmetros (`/user?id=1` → `/user?id=2`)
- CORS mal configurado

**Como prevenir:**
- Implementar controls de acesso em todas as camadas
- Validar permissões server-side
- Usar UUIDs em vez de IDs sequenciais quando possível
- Configurar CORS corretamente

---

### A02:2021 — Cryptographic Failures
**O que é:** Exposição de dados sensíveis por criptografia fraca ou ausente.

**Exemplos:**
- Transmitir senhas em texto plano
- Usar TLS 1.0/1.1
- Armazenar senhas sem hash+salt

**Como prevenir:**
- HTTPS everywhere
- Hash de senhas com bcrypt/argon2
- Nunca logar dados sensíveis
- Criptografia de dados em repouso

---

### A03:2021 — Injection (SQLi)
**O que é:** Injeção de comandos não confiáveis em interpretadores.

**Exemplos:**
```sql
-- vulnerable:
query = "SELECT * FROM users WHERE id = " + userInput
-- attacker input: 1 OR 1=1 → retorna todos os usuários

-- safe (prepared statements):
query = "SELECT * FROM users WHERE id = $1"
```

**Como prevenir:**
- Use prepared statements
- Validação de entrada (whitelist)
- ORMs com proteção automática
- Principio do menor privilégio no DB

---

### A04:2021 — Insecure Design
**O que é:** Flaws arquiteturais, ausência de security by design.

**Exemplos:**
- Ausência de rate limiting
- Sem proteção contra brute force
- Excesso de dados em responses

**Como prevenir:**
 threat-modeling desde o início
- Reviews de segurança na arquitetura
- Stateless design onde possível

---

### A05:2021 — Security Misconfiguration
**O que é:** Configurações padrão inseguras, informações expostas.

**Exemplos:**
- Stack traces em produção
- Páginas de admin sem autenticação
- Headers de segurança ausentes

**Como prevenir:**
- Hardening guides por plataforma
- Automatizar configurações seguras
- Regular scans de configuração
- Headers: HSTS, CSP, X-Frame-Options

---

### A06:2021 — Vulnerable and Outdated Components
**O que é:** Libraries, frameworks, dependências com vulnerabilidades conhecidas.

**Como prevenir:**
- Gerenciador de dependências (npm audit, pip-audit)
- Monitorar CVEs
- Remove unused dependencies
- Patch management processo

---

### A07:2021 — Identification and Authentication Failures
**O que é:** Implementação falha de login, session management.

**Exemplos:**
- Sem proteção contra credential stuffing
- Session timeout infinito
- Predictable session tokens

**Como prevenir:**
- Multi-factor authentication (MFA)
- Session rotation
- Breach alerting (HaveIBeenPwned API)
- Secure cookies (HttpOnly, SameSite=Strict)

---

### A08:2021 — Software and Data Integrity Failures
**O que é:** Ataques na cadeia de suprimentos, deserialização insegura.

**Exemplos:**
- CI/CD sem code signing
- Updates não verificados
- Deserialização de objetos não confiáveis

**Como prevenir:**
- Code signing
- Immutable artifacts
- Verify signatures antes de execução
- Avoid deserialization of untrusted data

---

### A09:2021 — Security Logging and Monitoring Failures
**O que é:** Falhas em detectar e responder a ataques.

**Como prevenir:**
- Log tudo (auth, access, errors)
- Use SIEM
- Alertas em tempo real
- Retain logs (pelo menos 90 dias)

---

### A10:2021 — Server-Side Request Forgery (SSRF)
**O que é:** Forçar servidor a fazer requisições não autorizadas.

**Exemplos:**
- Input de URL que o servidor busca
- Acesso a metadados da nuvem (AWS metadata)
- Internal network scanning

**Como prevenir:**
- Allowlist de domínios/IPs permitidos
- Disable HTTP/2 para requests outbound
- Validate URLs server-side
- Network segmentation

---

## Ferramentas de Teste

- **Burp Suite** — Proxy de segurança
- **OWASP ZAP** — Scanner automatizado
- **Nikto** — Web server scanner
- **Nmap** — Port scanning
- **sqlmap** — SQL injection automation
- **WPScan** — WordPress scanner

---

## Boas Práticas Rápidas

✅ Sempre: HTTPS, Headers de segurança, Input validation, Prepared statements
❌ Nunca: Credenciais em código, Debug em produção, Stack traces ao usuário

---

*Recurso gerado por Claw Knowledge Hub • Use o botão "Iniciar" para registrar seu progresso e ganhar XP!*
