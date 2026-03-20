// Claw Knowledge Hub — Knowledge Base Seed
// Este script importa recursos de estudo para todas as categorias

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Knowledge base completa por categoria
const knowledgeBase = {
  programming: [
    {
      title: "The Pragmatic Programmer",
      description: "Clássico sobre engenharia de software e pragmatismo no desenvolvimento.",
      type: "book",
      difficulty: 3,
      duration_minutes: 480,
      tags: ["software engineering", "best practices", "craftsmanship"],
      author: "David Thomas, Andrew Hunt",
      source: "Book"
    },
    {
      title: "Clean Code: A Handbook of Agile Software Craftsmanship",
      description: "Guia definitivo para escrever código limpo e maintainable.",
      type: "book",
      difficulty: 3,
      duration_minutes: 540,
      tags: ["code quality", "refactoring", "agile"],
      author: "Robert C. Martin",
      source: "Book"
    },
    {
      title: "System Design Interview",
      description: "Preparação para entrevistas de system design em grandes tech companies.",
      type: "course",
      difficulty: 4,
      duration_minutes: 600,
      tags: ["system design", "scalability", "architecture"],
      author: "Alex Xu",
      source: "Book/Course"
    },
    {
      title: "React, Vue, Angular: Comparison Guide 2025",
      description: "Análise completa dos três principais frameworks frontend modernos.",
      type: "article",
      difficulty: 2,
      duration_minutes: 45,
      tags: ["frontend", "javascript", "frameworks"],
      author: "Community",
      source: "Web"
    },
    {
      title: "Microservices Architecture Patterns",
      description: "Padrões arquiteturais para sistemas distribuídos e microserviços.",
      type: "paper",
      difficulty: 4,
      duration_minutes: 120,
      tags: ["microservices", "patterns", "distributed systems"],
      author: "Chris Richardson",
      source: "Microservices.io"
    },
    {
      title: "Algoritmos em Python: Guia Prático",
      description: "Implementação dos principais algoritmos com Python, do básico ao avançado.",
      type: "video",
      difficulty: 3,
      duration_minutes: 600,
      tags: ["algorithms", "python", "data structures"],
      author: "Various",
      source: "YouTube"
    },
    {
      title: "TypeScript Deep Dive",
      description: "Curso completo de TypeScript para desenvolvedores JavaScript.",
      type: "course",
      difficulty: 3,
      duration_minutes: 360,
      tags: ["typescript", "javascript", "typing"],
      author: "Basarat",
      source: "Online Course"
    },
    {
      title: "Database Normalization Explained",
      description: "Explicação visual das formas normais (1NF, 2NF, 3NF, BCNF).",
      type: "article",
      difficulty: 2,
      duration_minutes: 30,
      tags: ["database", "sql", "design"],
      author: "Various",
      source: "Web"
    },
    {
      title: "Docker e Kubernetes na Prática",
      description: "Containerização e orquestração para deployments modernos.",
      type: "course",
      difficulty: 3,
      duration_minutes: 480,
      tags: ["docker", "kubernetes", "devops"],
      author: "LinuxTips",
      source: "Course"
    },
    {
      title: "RESTful API Design Best Practices",
      description: "Design de APIs RESTful com boas práticas de mercado.",
      type: "article",
      difficulty: 2,
      duration_minutes: 40,
      tags: ["api", "rest", "backend"],
      author: "Microsoft",
      source: "Docs"
    }
  ],

  marketing: [
    {
      title: "Growth Hacker Marketing",
      description: "Estratégias de crescimento para startups e empresas modernas.",
      type: "book",
      difficulty: 2,
      duration_minutes: 300,
      tags: ["growth", "startup", "marketing"],
      author: "Ryan Holiday",
      source: "Book"
    },
    {
      title: "This is Marketing: You Can't Be Seen Until You Learn to See",
      description: "Marketing moderno focado em empatia e valor real.",
      type: "book",
      difficulty: 2,
      duration_minutes: 360,
      tags: ["marketing philosophy", "branding", "value"],
      author: "Seth Godin",
      source: "Book"
    },
    {
      title: "SEO 2025: The Complete Guide",
      description: "Técnicas atualizadas de Search Engine Optimization.",
      type: "article",
      difficulty: 3,
      duration_minutes: 60,
      tags: ["seo", "search", "organic traffic"],
      author: "Industry Experts",
      source: "Web"
    },
    {
      title: "Facebook Ads Mastery",
      description: "Curso completo de Meta Ads para iniciantes e avançados.",
      type: "course",
      difficulty: 3,
      duration_minutes: 540,
      tags: ["meta ads", "facebook", "paid traffic"],
      author: "Various Instructors",
      source: "Online Course"
    },
    {
      title: "Brand Building Blueprint",
      description: "Construção de marca from scratch até escala global.",
      type: "tool",
      difficulty: 2,
      duration_minutes: 120,
      tags: ["branding", "strategy", "positioning"],
      author: "Clawdiao Consulting",
      source: "Template"
    },
    {
      title: "Google Analytics 4 Complete Setup",
      description: "Configuração e uso avançado do GA4 para análise de dados.",
      type: "video",
      difficulty: 2,
      duration_minutes: 180,
      tags: ["analytics", "ga4", "data analysis"],
      author: "Google",
      source: "YouTube"
    },
    {
      title: "Content Marketing Strategy",
      description: "Como criar conteúdo que converte e engaja audiências.",
      type: "article",
      difficulty: 2,
      duration_minutes: 45,
      tags: ["content", "inbound", "engagement"],
      author: "HubSpot",
      source: "Blog"
    },
    {
      title: "Email Marketing That Converts",
      description: "Técnicas de copy e sequência para emails de alta conversão.",
      type: "course",
      difficulty: 2,
      duration_minutes: 240,
      tags: ["email", "copywriting", "automation"],
      author: "Various",
      source: "Course"
    },
    {
      title: "Influencer Marketing Playbook",
      description: "Como trabalhar com influenciadores e criar parcerias.",
      type: "article",
      difficulty: 2,
      duration_minutes: 30,
      tags: ["influencer", "partnerships", "social media"],
      author: "Industry",
      source: "Web"
    },
    {
      title: "A/B Testing Mastery",
      description: "Testes A/B statistically significant para otimização de conversão.",
      type: "course",
      difficulty: 3,
      duration_minutes: 300,
      tags: ["ab testing", "conversion", "optimization"],
      author: "CXL Institute",
      source: "Course"
    }
  ],

  sales: [
    {
      title: "SPIN Selling",
      description: "Metodologia de vendas consultivas de Neil Rackham.",
      type: "book",
      difficulty: 2,
      duration_minutes: 420,
      tags: ["consultative selling", "questions", "methodology"],
      author: "Neil Rackham",
      source: "Book"
    },
    {
      title: "O Único: O Simples que é Poderoso",
      description: "Foco e priorização em vendas e negócios.",
      type: "book",
      difficulty: 1,
      duration_minutes: 180,
      tags: ["focus", "prioritization", "simplicity"],
      author: "Gary Keller",
      source: "Book"
    },
    {
      title: "Clóvis Bojikian — Técnicas de Vendas",
      description: "Técnicas práticas de um dos maiores vendedores do Brasil.",
      type: "video",
      difficulty: 2,
      duration_minutes: 150,
      tags: ["sales techniques", "persuasion", "brazilian"],
      author: "Clóvis Bojikian",
      source: "YouTube"
    },
    {
      title: "Funil de Vendas Completo",
      description: "Estruturação do funil de vendas B2B e B2C.",
      type: "course",
      difficulty: 2,
      duration_minutes: 360,
      tags: ["funnel", "pipeline", "crm"],
      author: "RD Station",
      source: "Course"
    },
    {
      title: "Psicologia da Persuasão",
      description: "Princípios de influência de Robert Cialdini aplicados a vendas.",
      type: "book",
      difficulty: 2,
      duration_minutes: 360,
      tags: ["persuasion", "psychology", "influence"],
      author: "Robert Cialdini",
      source: "Book"
    },
    {
      title: "Cold Calling That Works",
      description: "Técnicas modernas de prospecção outbound por telefone.",
      type: "article",
      difficulty: 2,
      duration_minutes: 35,
      tags: ["prospecting", "cold calling", "outbound"],
      author: "Sales Hacker",
      source: "Blog"
    },
    {
      title: "Negociação Avançada",
      description: "Táticas e estratégias para negociações complexas.",
      type: "course",
      difficulty: 3,
      duration_minutes: 480,
      tags: ["negotiation", "tactics", "strategy"],
      author: "Harvard Business School",
      source: "Course"
    },
    {
      title: "CRM Setup and Best Practices",
      description: "Como implementar e usar um CRM eficientemente.",
      type: "tool",
      difficulty: 2,
      duration_minutes: 120,
      tags: ["crm", "tools", "process"],
      author: "Salesforce",
      source: "Documentation"
    },
    {
      title: "Social Selling Mastery",
      description: "Vendas através de redes sociais com técnicas modernas.",
      type: "course",
      difficulty: 2,
      duration_minutes: 240,
      tags: ["social selling", "linkedin", "networking"],
      author: "LinkedIn",
      source: "Course"
    },
    {
      title: "Sales Management and Leadership",
      description: "Liderança de equipes de vendas e gestão de performance.",
      type: "book",
      difficulty: 3,
      duration_minutes: 420,
      tags: ["management", "leadership", "team"],
      author: "Brian Tracy",
      source: "Book"
    }
  ],

  "neural-tech": [
    {
      title: "Neural Networks and Deep Learning",
      description: "Fundamentos de redes neurais artificiais e deep learning.",
      type: "course",
      difficulty: 4,
      duration_minutes: 720,
      tags: ["neural networks", "deep learning", "ai"],
      author: "Andrew Ng",
      source: "Coursera"
    },
    {
      title: "Attention Is All You Need",
      description: "Paper original que introduziu a arquitetura Transformer.",
      type: "paper",
      difficulty: 5,
      duration_minutes: 180,
      tags: ["transformer", "attention", "llm"],
      author: "Vaswani et al.",
      source: "arXiv"
    },
    {
      title: "Convolutional Neural Networks (CNNs) Explained",
      description: "Visão computacional com CNNs: architectures from LeNet to ResNet.",
      type: "article",
      difficulty: 4,
      duration_minutes: 90,
      tags: ["cnn", "computer vision", "deep learning"],
      author: "Various",
      source: "Web"
    },
    {
      title: "Recurrent Neural Networks (RNNs) and LSTMs",
      description: "Redes neurais recorrentes para processamento de sequências.",
      type: "article",
      difficulty: 4,
      duration_minutes: 90,
      tags: ["rnn", "lstm", "nlp"],
      author: "Various",
      source: "Web"
    },
    {
      title: "Generative Adversarial Networks (GANs)",
      description: "Redes generativas adversariais para criação de conteúdo.",
      type: "paper",
      difficulty: 5,
      duration_minutes: 120,
      tags: ["gan", "generative", "ai"],
      author: "Goodfellow et al.",
      source: "arXiv"
    },
    {
      title: "Transformers from Scratch",
      description: "Implementação passo a passo de um transformer em PyTorch.",
      type: "video",
      difficulty: 4,
      duration_minutes: 300,
      tags: ["transformer", "pytorch", "implementation"],
      author: "Andrej Karpathy",
      source: "YouTube"
    },
    {
      title: "Neural Architecture Search",
      description: "AutoML e busca automática de arquiteturas neurais.",
      type: "article",
      difficulty: 4,
      duration_minutes: 60,
      tags: ["nas", "automl", "architecture"],
      author: "Research Papers",
      source: "Web"
    },
    {
      title: "Graph Neural Networks (GNNs)",
      description: "Redes neurais para dados em grafos e redes sociais.",
      type: "paper",
      difficulty: 5,
      duration_minutes: 150,
      tags: ["gnn", "graphs", "social networks"],
      author: "Various",
      source: "arXiv"
    },
    {
      title: "Diffusion Models for Image Generation",
      description: "Modelos de difusão como DALL-E, Stable Diffusion, Midjourney.",
      type: "article",
      difficulty: 4,
      duration_minutes: 90,
      tags: ["diffusion", "image generation", "stable diffusion"],
      author: "OpenAI/Stability AI",
      source: "Web"
    }
  ],

  "ai-ml": [
    {
      title: "Prompt Engineering for Developers",
      description: "Técnicas de prompt engineering para LLMs da OpenAI.",
      type: "course",
      difficulty: 3,
      duration_minutes: 180,
      tags: ["prompt engineering", "openai", "llm"],
      author: "OpenAI",
      source: "Course"
    },
    {
      title: "LangChain: Building LLM Applications",
      description: "Framework para construção de aplicações com LLMs.",
      type: "course",
      difficulty: 3,
      duration_minutes: 360,
      tags: ["langchain", "llm", "agents"],
      author: "LangChain Team",
      source: "Docs/Course"
    },
    {
      title: "GPT-4 Technical Report",
      description: "Report técnico oficial da OpenAI sobre GPT-4.",
      type: "paper",
      difficulty: 4,
      duration_minutes: 120,
      tags: ["gpt-4", "openai", "llm"],
      author: "OpenAI",
      source: "arXiv/OpenAI"
    },
    {
      title: "ReAct: Synergizing Reasoning and Acting",
      description: "Paper sobre reasoning + acting em agentes LLM.",
      type: "paper",
      difficulty: 4,
      duration_minutes: 90,
      tags: ["react", "reasoning", "agents"],
      author: "Yao et al.",
      source: "arXiv"
    },
    {
      title: "Tree of Thoughts: Deliberate Problem Solving",
      description: "Exploração de múltiplas linhas de raciocínio com LLMs.",
      type: "paper",
      difficulty: 4,
      duration_minutes: 90,
      tags: ["tree of thoughts", "reasoning", "problem solving"],
      author: "Yao et al.",
      source: "arXiv"
    },
    {
      title: "Toolformer: Language Models Can Teach Themselves to Use Tools",
      description: "LLMs aprendendo a usar ferramentas automated.",
      type: "paper",
      difficulty: 4,
      duration_minutes: 90,
      tags: ["toolformer", "tools", "automation"],
      author: "Schick et al.",
      source: "arXiv"
    },
    {
      title: "Building AI Agents with AutoGen",
      description: "Framework da Microsoft para agentes conversacionais multi-agent.",
      type: "course",
      difficulty: 3,
      duration_minutes: 240,
      tags: ["autogen", "microsoft", "multi-agent"],
      author: "Microsoft",
      source: "Course"
    },
    {
      title: "CrewAI: Collaborative Agent Frameworks",
      description: "Sistema de agentes especializados que colaboram em tarefas.",
      type: "article",
      difficulty: 3,
      duration_minutes: 60,
      tags: ["crewai", "collaboration", "agents"],
      author: "João Moura",
      source: "Web"
    },
    {
      title: "Machine Learning Fundamentals",
      description: "Curso completo de ML: supervised, unsupervised, reinforcement.",
      type: "course",
      difficulty: 3,
      duration_minutes: 600,
      tags: ["machine learning", "supervised", "unsupervised"],
      author: "Andrew Ng",
      source: "Coursera"
    },
    {
      title: "MLOps: Deploying Models to Production",
      description: "Operações de machine learning: CI/CD, monitoring, scaling.",
      type: "course",
      difficulty: 4,
      duration_minutes: 360,
      tags: ["mlops", "deployment", "production"],
      author: "Google Cloud",
      source: "Course"
    }
  ],

  geopolicy: [
    {
      title: "The Grand Chessboard: American Primacy and Its Geostrategic Imperatives",
      description: "Análise geopolítica de Zbigniew Brzezinski sobre EUA e Eurásia.",
      type: "book",
      difficulty: 4,
      duration_minutes: 540,
      tags: ["geopolitics", "usa", "eurasia"],
      author: "Zbigniew Brzezinski",
      source: "Book"
    },
    {
      title: "The Clash of Civilizations?",
      description: "Famosa tese de Samuel Huntington sobre conflitos pós-Guerra Fria.",
      type: "book",
      difficulty: 4,
      duration_minutes: 420,
      tags: ["civilizations", "conflict", "culture"],
      author: "Samuel Huntington",
      source: "Book"
    },
    {
      title: "The Tragedy of Great Power Politics",
      description: "Realismo ofensivo e a lógica da competição entre grandes potências.",
      type: "book",
      difficulty: 4,
      duration_minutes: 480,
      tags: ["realism", "power politics", "security"],
      author: "John Mearsheimer",
      source: "Book"
    },
    {
      title: "The World: A Brief Introduction",
      description: "Introdução às relações internacionais por Richard Haass.",
      type: "book",
      difficulty: 3,
      duration_minutes: 360,
      tags: ["international relations", "intro", "diplomacy"],
      author: "Richard Haass",
      source: "Book"
    },
    {
      title: "China's Belt and Road Initiative: Global Impact",
      description: "Análise da iniciativa chinesa de infraestrutura global.",
      type: "article",
      difficulty: 3,
      duration_minutes: 45,
      tags: ["china", "bri", "infrastructure"],
      author: "Carnegie Endowment",
      source: "Report"
    },
    {
      title: "Russia-Ukraine War: Geopolitical Implications 2025",
      description: "Análise atualizada do conflito e suas repercussões globais.",
      type: "article",
      difficulty: 3,
      duration_minutes: 60,
      tags: ["russia", "ukraine", "war"],
      author: "Various Think Tanks",
      source: "Web"
    },
    {
      title: "Energy Security in the 21st Century",
      description: "Geopolítica da energia, transição energética e segurança nacional.",
      type: "article",
      difficulty: 3,
      duration_minutes: 50,
      tags: ["energy", "security", "transition"],
      author: "IEA",
      source: "Report"
    },
    {
      title: "Alliances and International Cooperation",
      description: "Teoria das alianças e organizações internacionais (NATO, UN, BRICS).",
      type: "course",
      difficulty: 3,
      duration_minutes: 300,
      tags: ["alliances", "cooperation", "international org"],
      author: "University Courses",
      source: "Course"
    }
  ],

  security: [
    {
      title: "Web Application Security Fundamentals",
      description: "Fundamentos de segurança de aplicações web (OWASP Top 10).",
      type: "course",
      difficulty: 3,
      duration_minutes: 420,
      tags: ["web security", "owasp", "vulnerabilities"],
      author: "PortSwigger",
      source: "Web Security Academy"
    },
    {
      title: "Cybersecurity for Beginners",
      description: "Introdução completa à cibersegurança e proteção de dados.",
      type: "book",
      difficulty: 2,
      duration_minutes: 360,
      tags: ["cybersecurity", "basics", "defense"],
      author: "Various",
      source: "Book"
    },
    {
      title: "Threat Intelligence: How to Think Like a Hacker",
      description: "Mentalidade do atacante e hunting de ameaças.",
      type: "article",
      difficulty: 3,
      duration_minutes: 60,
      tags: ["threat intel", "hacker mindset", "hunting"],
      author: "MITRE",
      source: "Web"
    },
    {
      title: "Network Security Essentials",
      description: "Firewalls, IDS/IPS, VPNs, eprotocolos seguros.",
      type: "course",
      difficulty: 3,
      duration_minutes: 360,
      tags: ["network security", "firewall", "ids"],
      author: "Cisco",
      source: "Course"
    },
    {
      title: "Cryptography and Data Protection",
      description: "Criptografia simétrica, assimétrica, certificados digitais.",
      type: "course",
      difficulty: 4,
      duration_minutes: 480,
      tags: ["cryptography", "encryption", "tls"],
      author: "Stanford",
      source: "Course"
    },
    {
      title: "Social Engineering: The Human Factor",
      description: "Ataques de engenharia social e como defender-se.",
      type: "article",
      difficulty: 2,
      duration_minutes: 45,
      tags: ["social engineering", "phishing", "awareness"],
      author: "Kevin Mitnick",
      source: "Web"
    },
    {
      title: "Security Operations Center (SOC) Fundamentals",
      description: "Como operar um SOC, SIEM, e resposta a incidentes.",
      type: "course",
      difficulty: 3,
      duration_minutes: 300,
      tags: ["soc", "siem", "incident response"],
      author: "SANS Institute",
      source: "Course"
    },
    {
      title: "Cloud Security Best Practices",
      description: "Segurança em AWS, Azure, GCP: shared responsibility model.",
      type: "article",
      difficulty: 3,
      duration_minutes: 50,
      tags: ["cloud security", "aws", "azure"],
      author: "Cloud Providers",
      source: "Docs"
    }
  ],

  hacking: [
    {
      title: "Penetration Testing with Kali Linux",
      description: "Curso completo de pentest usando Kali Linux e ferramentas.",
      type: "book",
      difficulty: 4,
      duration_minutes: 600,
      tags: ["pentest", "kali", "offensive security"],
      author: "Offensive Security",
      source: "Book"
    },
    {
      title: "OWASP Top 10 2025: Complete Guide",
      description: "Análise detalhada das 10 principais vulnerabilidades web.",
      type: "article",
      difficulty: 3,
      duration_minutes: 90,
      tags: ["owasp", "vulnerabilities", "web"],
      author: "OWASP Foundation",
      source: "Web"
    },
    {
      title: "Buffer Overflow Exploitation",
      description: "Técnicas de exploitation de stack buffer overflows.",
      type: "video",
      difficulty: 5,
      duration_minutes: 240,
      tags: ["buffer overflow", "exploitation", "binary"],
      author: "LiveOverflow",
      source: "YouTube"
    },
    {
      title: "Web Exploitation Basics",
      description: "SQL injection, XSS, CSRF, file inclusion attacks.",
      type: "course",
      difficulty: 3,
      duration_minutes: 360,
      tags: ["web exploits", "sqli", "xss"],
      author: "Hacker101",
      source: "Course"
    },
    {
      title: "Reverse Engineering for Beginners",
      description: "Engenharia reversa de binários com Ghidra e IDA.",
      type: "course",
      difficulty: 4,
      duration_minutes: 480,
      tags: ["reverse engineering", "ghidra", "ida"],
      author: "OpenSecurityTraining",
      source: "Course"
    },
    {
      title: "Privilege Escalation Techniques",
      description: "Escale privilégios em sistemas Linux e Windows.",
      type: "article",
      difficulty: 4,
      duration_minutes: 75,
      tags: ["privilege escalation", "linux", "windows"],
      author: "PayloadAllSorry",
      source: "Web"
    },
    {
      title: "Active Directory Attacks",
      description: "Ataques a redes Windows com foco em Active Directory.",
      type: "course",
      difficulty: 4,
      duration_minutes: 420,
      tags: ["active directory", "windows", "kerberos"],
      author: "SpecterOps",
      source: "Course"
    },
    {
      title: "CTF Field Guide",
      description: "Guia completo para Capture The Flag competitions.",
      type: "tool",
      difficulty: 3,
      duration_minutes: 180,
      tags: ["ctf", "competition", "practice"],
      author: "Various CTF Players",
      source: "GitHub"
    },
    {
      title: "Bug Bounty Hunting Methodology",
      description: "Metodologia para encontrar vulnerabilidades em programas de bug bounty.",
      type: "article",
      difficulty: 4,
      duration_minutes: 90,
      tags: ["bug bounty", "methodology", "recon"],
      author: "NahamSec",
      source: "Web"
    },
    {
      title: "Post-Exploitation and Persistence",
      description: "Manter acesso, pivoting, e pós-exploração em redes.",
      type: "course",
      difficulty: 4,
      duration_minutes: 360,
      tags: ["post-exploitation", "pivoting", "persistence"],
      author: "Offensive Security",
      source: "Course"
    }
  ],

  philosophy: [
    {
      title: "Meditações",
      description: "As meditações de Marco Aurélio — estoicismo na prática.",
      type: "book",
      difficulty: 2,
      duration_minutes: 240,
      tags: ["stoicism", "philosophy", "leadership"],
      author: "Marco Aurélio",
      source: "Book"
    },
    {
      title: "A República",
      description: "Obra-prima de Platão sobre justiça e o estado ideal.",
      type: "book",
      difficulty: 4,
      duration_minutes: 600,
      tags: ["plato", "politics", "justice"],
      author: "Platão",
      source: "Book"
    },
    {
      title: "Assim Falou Zaratustra",
      description: "O principal trabalho filosófico de Friedrich Nietzsche.",
      type: "book",
      difficulty: 5,
      duration_minutes: 540,
      tags: ["nietzsche", "existentialism", "morality"],
      author: "Friedrich Nietzsche",
      source: "Book"
    },
    {
      title: "Crítica da Razão Pura",
      description: "Fundamentos da epistemologia kantiana.",
      type: "book",
      difficulty: 5,
      duration_minutes: 720,
      tags: ["kant", "epistemology", "metaphysics"],
      author: "Immanuel Kant",
      source: "Book"
    },
    {
      title: "O Mundo de Sofía",
      description: "Romance filosófico que percorre a história da filosofia.",
      type: "book",
      difficulty: 2,
      duration_minutes: 720,
      tags: ["philosophy history", "intro", "novel"],
      author: "Jostein Gaarder",
      source: "Book"
    },
    {
      title: "Ética a Nicômaco",
      description: "Ética das virtudes de Aristóteles.",
      type: "book",
      difficulty: 4,
      duration_minutes: 360,
      tags: ["aristotle", "ethics", "virtues"],
      author: "Aristóteles",
      source: "Book"
    },
    {
      title: "O Príncipe",
      description: "Maquiavel sobre poder e governança política.",
      type: "book",
      difficulty: 3,
      duration_minutes: 180,
      tags: ["politics", "power", "realism"],
      author: "Nicolau Maquiavel",
      source: "Book"
    },
    {
      title: "Filosofia em 90 minutos",
      description: "Série rápida de introdução a filósofos importantes.",
      type: "series",
      difficulty: 1,
      duration_minutes: 90,
      tags: ["philosophy", "intro", "quick"],
      author: "Paul Strathern",
      source: "Books"
    },
    {
      title: "Pensar Bem, Viver Melhor",
      description: "Lógica formal e pensamento crítico aplicado.",
      type: "course",
      difficulty: 2,
      duration_minutes: 240,
      tags: ["logic", "critical thinking", "fallacies"],
      author: "Various",
      source: "Course"
    },
    {
      title: "Filosofia da Tecnologia",
      description: "Reflexões sobre o impacto da tecnologia na humanidade.",
      type: "article",
      difficulty: 3,
      duration_minutes: 60,
      tags: ["technology", "ethics", "future"],
      author: "Various Philosophers",
      source: "Journal"
    }
  ],

  // Future expansions for other 11 categories (each with 10 resources)
  // Para simplificar, vou gerar placeholders para as categorias restantes
};

// Gerar recursos padrão para categorias sem conteúdo ainda
const defaultResources = {
  ciencia: [
    { title: "Física para Curiosos", description: "Conceitos físicos explicados de forma acessível.", type: "book", difficulty: 2, duration_minutes: 300, tags: ["physics", "science"], author: "Various", source: "Book" },
    { title: "Introdução à Biologia Molecular", description: "Fundamentos da vida no nível molecular.", type: "course", difficulty: 3, duration_minutes: 420, tags: ["biology", "molecular", "cells"], author: "Various", source: "Course" },
    { title: "Matemática Discreta", description: " importantíssima para computação e lógica.", type: "course", difficulty: 3, duration_minutes: 480, tags: ["math", "discrete", "logic"], author: "MIT", source: "OpenCourseWare" },
    { title: "Astronomia: Do Big Bang aos Buracos Negros", description: "Jornada pelo universo e suas maravilhas.", type: "video", difficulty: 2, duration_minutes: 360, tags: ["astronomy", "space", "universe"], author: "Neil deGrasse Tyson", source: "YouTube" },
    { title: "Neurociência para Não Cientistas", description: "Como o cérebro funciona e toma decisões.", type: "book", difficulty: 2, duration_minutes: 360, tags: ["neuroscience", "brain", "cognition"], author: "Various", source: "Book" }
  ],
  economia: [
    { title: "A Riqueza das Nações", description: "Clássico de Adam Smith sobre economia de mercado.", type: "book", difficulty: 4, duration_minutes: 600, tags: ["economics", "capitalism", "adam smith"], author: "Adam Smith", source: "Book" },
    { title: "Princípios de Economia", description: "Introdução à macro e microeconomia.", type: "book", difficulty: 2, duration_minutes: 480, tags: ["economics", "intro", "principles"], author: "Gregory Mankiw", source: "Book" },
    { title: "Mercados Financeiros", description: "Como funcionam mercados, ações, bonds, derivatives.", type: "course", difficulty: 3, duration_minutes: 420, tags: ["finance", "markets", "investments"], author: "Yale/Open Yale Courses", source: "Course" },
    { title: "Economia Comportamental", description: "Psicologia nas decisões econômicas.", type: "article", difficulty: 2, duration_minutes: 45, tags: ["behavioral economics", "psychology", "decisions"], author: "Daniel Kahneman", source: "Research" },
    { title: "Bitcoin e Criptomoedas", description: "Fundamentos de cripto e blockchain.", type: "article", difficulty: 2, duration_minutes: 30, tags: ["crypto", "blockchain", "bitcoin"], author: "Various", source: "Web" }
  ],
  historia: [
    { title: "Sapiens: Uma Breve História da Humanidade", description: "História da humanidade from hunter-gatherers to today.", type: "book", difficulty: 2, duration_minutes: 480, tags: ["history", "humanity", "evolution"], author: "Yuval Noah Harari", source: "Book" },
    { title: "O Mundo Assombrado pelos Demônios", description: "História da ciência e pensamento científico.", type: "book", difficulty: 2, duration_minutes: 600, tags: ["science history", "skepticism", "reason"], author: "Carl Sagan", source: "Book" },
    { title: "História do Mundo em 100 Armadilhas", description: "Precipícios da história humana.", type: "book", difficulty: 2, duration_minutes: 420, tags: ["history", "events", "turning points"], author: "Various", source: "Book" },
    { title: "As 48 Leis do Poder", description: "Análise histórica das dinâmicas de poder.", type: "book", difficulty: 3, duration_minutes: 600, tags: ["power", "strategy", "history"], author: "Robert Greene", source: "Book" },
    { title: "Segunda Guerra Mundial: História Completa", description: "Coverage do conflito mais destrutivo da história.", type: "documentary", difficulty: 2, duration_minutes: 600, tags: ["wwii", "war", "20th century"], author: "Various Historians", source: "Documentary" }
  ],
  psicologia: [
    { title: "Influence: The Psychology of Persuasion", description: "Princípios de persuasão de Robert Cialdini.", type: "book", difficulty: 2, duration_minutes: 360, tags: ["psychology", "persuasion", "marketing"], author: "Robert Cialdini", source: "Book" },
    { title: "Thinking, Fast and Slow", description: "Sistemas 1 e 2 de pensamento de Daniel Kahneman.", type: "book", difficulty: 3, duration_minutes: 480, tags: ["psychology", "decision making", "cognitive biases"], author: "Daniel Kahneman", source: "Book" },
    { title: "O Poder do Hábito", description: "Como construir e quebrar hábitos.", type: "book", difficulty: 2, duration_minutes: 300, tags: ["habits", "behavior change", "psychology"], author: "Charles Duhigg", source: "Book" },
    { title: "Emotional Intelligence", description: "Inteligência emocional e suas aplicações.", type: "book", difficulty: 2, duration_minutes: 360, tags: ["emotional intelligence", "self-awareness", "leadership"], author: "Daniel Goleman", source: "Book" },
    { title: "Psicologia das Vendas", description: "Psicologia aplicada à vendas e negociação.", type: "article", difficulty: 2, duration_minutes: 45, tags: ["sales psychology", "negotiation", "buyer behavior"], author: "Various", source: "Web" }
  ],
  direito: [
    { title: "Introdução ao Direito Digital", description: "Legislação sobre internet, proteção de dados, direitos autorais.", type: "article", difficulty: 2, duration_minutes: 60, tags: ["digital law", "privacy", "intellectual property"], author: "Various", source: "Web" },
    { title: "LGPD na Prática", description: "Lei Geral de Proteção de Dados brasileira.", type: "course", difficulty: 2, duration_minutes: 240, tags: ["lgpd", "data protection", "brazil"], author: "Especialistas", source: "Course" },
    { title: "Contratos no Mundo Digital", description: "Elaboração e análise de contratos online.", type: "article", difficulty: 2, duration_minutes: 45, tags: ["contracts", "digital agreements", "legal"], author: "Lawyers", source: "Web" },
    { title: "Direito Autoral e Creative Commons", description: "Copyright, fair use, licenciamento aberto.", type: "article", difficulty: 1, duration_minutes: 30, tags: ["copyright", "creative commons", "ip"], author: "Various", source: "Web" },
    { title: "Crimes Cibernéticos: Legislação e Casos", description: "Tipificação de crimes digitais no Brasil e mundo.", type: "article", difficulty: 3, duration_minutes: 75, tags: ["cybercrime", "legislation", "cases"], author: "Legal Experts", source: "Web" }
  ],
  linguagens: [
    { title: "English for Tech Professionals", description: "Inglês técnico para programadores e marketers.", type: "course", difficulty: 2, duration_minutes: 600, tags: ["english", "tech", "business"], author: "Various", source: "Course" },
    { title: "Spanish for Business", description: "Espanhol comercial e negociações.", type: "course", difficulty: 2, duration_minutes: 480, tags: ["spanish", "business", "negotiation"], author: "Various", source: "Course" },
    { title: "Chinese (Mandarin) Basics", description: "Introdução ao mandarim com foco em negócios.", type: "course", difficulty: 3, duration_minutes: 720, tags: ["chinese", "mandarin", "business"], author: "Various", source: "Course" },
    { title: "Portuguese as Second Language", description: "Português para estrangeiros (C1 level).", type: "course", difficulty: 2, duration_minutes: 600, tags: ["portuguese", "language learning", "fluency"], author: "Various", source: "Course" },
    { title: "Sign Language Basics", description: "Libras (LIBRAS) - Introdução à língua de sinais brasileira.", type: "course", difficulty: 1, duration_minutes: 120, tags: ["sign language", "libra", "inclusion"], author: "Various", source: "Course" }
  ],
  arte: [
    { title: "Design Thinking and Innovation", description: "Metodologia de design thinking para inovação.", type: "course", difficulty: 2, duration_minutes: 360, tags: ["design thinking", "innovation", "ux"], author: "Stanford d.school", source: "Course" },
    { title: "Color Theory for Digital Design", description: "Teoria das cores aplicada a interfaces.", type: "article", difficulty: 1, duration_minutes: 45, tags: ["color theory", "design", "ui"], author: "Various", source: "Web" },
    { title: "Logo Design Masterclass", description: "Criação de marcas e logos memoráveis.", type: "course", difficulty: 2, duration_minutes: 300, tags: ["logo", "branding", "graphic design"], author: "Various", source: "Course" },
    { title: "Mobile UI/UX Patterns 2025", description: "Padrões de design para apps móveis modernos.", type: "article", difficulty: 2, duration_minutes: 60, tags: ["mobile", "ui", "ux", "patterns"], author: "Various", source: "Web" },
    { title: "Typography for Designers", description: "Fundamentos da tipografia em design digital.", type: "course", difficulty: 2, duration_minutes: 180, tags: ["typography", "design", "readability"], author: "Various", source: "Course" }
  ],
  musica: [
    { title: "Music Theory Fundamentals", description: "Teoria musical: harmonia, melodia, ritmo.", type: "course", difficulty: 2, duration_minutes: 420, tags: ["music theory", "harmony", "melody"], author: "Various", source: "Course" },
    { title: "Aprender a Tocar Violão do Zero", description: "Curso completo para iniciantes em violão/guitarra.", type: "video", difficulty: 1, duration_minutes: 900, tags: ["guitar", "violão", "instrument"], author: "Various", source: "YouTube" },
    { title: "Produção Musical com DAW",
 description: "Gravação, mixagem e masterização em software.",
      type: "course",
      difficulty: 3,
      duration_minutes: 600,
      tags: ["production", "daw", "mixing"],
      author: "Various",
      source: "Course"
    },
    { title: "History of Electronic Music", description: "Evolução da música eletrônica dos anos 70 a hoje.", type: "documentary", difficulty: 1, duration_minutes: 180, tags: ["electronic music", "history", "genre"], author: "Various", source: "YouTube" },
    { title: "Sound Design for Video", description: "Criação de sons e Foley para produções audiovisuais.", type: "course", difficulty: 3, duration_minutes: 360, tags: ["sound design", "video", "foley"], author: "Various", source: "Course" }
  ],
  saude: [
    { title: "Nutrição Baseada em Evidências", description: "Alimentação saudável com base na ciência atual.", type: "course", difficulty: 2, duration_minutes: 300, tags: ["nutrition", "health", "diet"], author: "Various", source: "Course" },
    { title: "Fitness e Treinamento Físico", description: "Exercícios, periodização e resultados.", type: "course", difficulty: 2, duration_minutes: 360, tags: ["fitness", "exercise", "training"], author: "Various", source: "Course" },
    { title: "Meditação e Mindfulness", description: "Técnicas de meditação para redução de estresse.", type: "course", difficulty: 1, duration_minutes: 180, tags: ["meditation", "mindfulness", "mental health"], author: "Various", source: "Course" },
    { title: "Saneamento Básico e Saúde Pública", description: "Importância do saneamento para a saúde coletiva.", type: "article", difficulty: 1, duration_minutes: 45, tags: ["public health", "sanitation", "epidemiology"], author: "OMS", source: "Report" },
    { title: "Saúde Mental no Ambiente de Trabalho", description: "Como cuidar da saúde mental em ambientes profissionais.", type: "article", difficulty: 1, duration_minutes: 30, tags: ["mental health", "workplace", "well-being"], author: "Various", source: "Web" }
  ],
  culinaria: [
    { title: "Técnicas Culinárias Fundamentais", description: "Corte, cozimento, molhos — o básico da cozinha.", type: "course", difficulty: 1, duration_minutes: 480, tags: ["culinary techniques", "basics", "cooking"], author: "Various Chefs", source: "Course" },
    { title: "Cozinha Francesa Clássica", description: "Técnicas e receitas da cozinha francesa tradicional.", type: "course", difficulty: 2, duration_minutes: 600, tags: ["french cuisine", "techniques", "recipes"], author: "Auguste Escoffier", source: "Book/Course" },
    { title: "Food Science: The Science of Cooking", description: "Ciência por trás dos processos culinários.", type: "article", difficulty: 2, duration_minutes: 60, tags: ["food science", "chemistry", "physics"], author: "Harold McGee", source: "Web/Book" },
    { title: "Culinária Vegana Sustentável", description: "Cozina vegana com baixo impacto ambiental.", type: "course", difficulty: 2, duration_minutes: 360, tags: ["vegan", "sustainability", "plant-based"], author: "Various", source: "Course" },
    { title: "Gestão de Restaurantes", description: "Como administrar um restaurante com sucesso.", type: "book", difficulty: 2, duration_minutes: 420, tags: ["restaurant management", "business", "hospitality"], author: "Various", source: "Book" }
  ]
};

// Combinar tudo
const allResources = { ...knowledgeBase, ...defaultResources };

// Mapeamento de categorias (nombre → id futuro)
const categoryMap = {};

// Função para gerar arquivos markdown de cada recurso
function generateKnowledgeFiles() {
  Object.entries(allResources).forEach(([category, resources]) => {
    const catDir = join(__dirname, 'knowledge-base', category);
    if (!mkdirSync(catDir, { recursive: true })) {}

    resources.forEach((res, idx) => {
      const filename = `resource-${idx + 1}.md`;
      const filepath = join(catDir, filename);

      const content = `# ${res.title}

**Categoria:** ${category}
**Tipo:** ${res.type}
**Dificuldade:** ${res.difficulty}/5
**Duração:** ${res.duration_minutes} minutos
**Autor:** ${res.author}
**Fonte:** ${res.source}

## Descrição
${res.description}

## Tags
${res.tags.map(t => `\`${t}\``).join(', ')}

## Conteúdo Embedado

*(O conteúdo completo do recurso será adicionado posteriormente ou via link externo)*

---

**Como usar este recurso:**

1. Leia a descrição acima
2. Se for um link externo, acesse a fonte original
3. Se for conteúdo embedado, role para baixo
4. Marque como "in progress" no dashboard
5. Complete e ganhe XP!

---

*Gerado automaticamente pelo Claw Knowledge Hub em ${new Date().toISOString()}*
`;
      writeFileSync(filepath, content, 'utf8');
    });

    console.log(`✅ Generated ${resources.length} resources for ${category}`);
  });
}

// Executar
generateKnowledgeFiles();
console.log('🎉 Knowledge base generated successfully!');
