# 📚 Biblioteca de Templates — Índice Completo

## 🎯 Visão Geral

Biblioteca unificada com **112 páginas de teste** em 3 categorias:

| Categoria | Count | Localização |
|-----------|-------|-------------|
| Formulários | 30 | `test-pages/forms/` |
| Landing Pages | 52 | `test-pages/landing-pages/` |
| Hero Sections | 30 | `test-pages/heroes/` |
| **Total** | **112** | — |

---

## 📝 Formulários (30)

Cada formulário inclui: Nome, Email, Telefone, Assunto, Mensagem.

**Arquivos:** `form-1.html` a `form-30.html`

**Uso:** Contato, inscrição, feedback, login, cadastro

---

## 🚀 Landing Pages (51)

### Gerados automaticamente (30)
`landing-1.html` a `landing-30.html`

Estrutura:
- Hero com CTA
- Features grid (3 colunas)
- Footer institucional
- Design responsivo

### Importados (21)
`index.html` + `lp1.html` a `lp20.html`

Diversos estilos e layouts, incluindo:
- Páginas de produto
- Captura de leads
- Webinar
- Lançamento

### 🌟 Premium — Ivan Oliveira Investimentos
`ivan-oliveira-investimentos.html`

Landing page de alto nível com:
- Design premium (tema escuro dourado)
- Hero com estatísticas impactantes
- Biografia profissional
- 6 serviços detalhados com cards animados
- Depoimento de cliente
- Formulário de captação multi-campos
- Animações de scroll e hover effects
- Totalmente responsivo
- 27KB de código otimizado

---

## 🎨 Hero Sections (30)

`hero-1.html` a `hero-30.html`

Cada hero inclui:
- Navegação superior
- Call-to-action primário e secundário
- Gradientes variados
- Full-screen (80vh)
- Design mobile-first

---

## 🔍 Como Usar

### 1. Navegue até a pasta
```bash
cd claw-knowledge-hub/frontend/test-pages/
```

### 2. Abra no navegador
```
file:///Caminho/claw-knowledge-hub/frontend/test-pages/forms/form-1.html
```

### 3. Copie e customize
- Edite texto, cores, imagens
- Adapte para seu projeto
- Integre com backend se necessário

---

## 🎨 Customização Rápida

### Cores
Edite CSS inline no arquivo. Procurar por:
- `background:` (fundo)
- `color:` (texto)
- `border-color:` (bordas)

### Texto
Substitua os textos entre tags:
- `<h1>`, `<p>`, `<button>`
- Placeholders de inputs

### Imagens
Substitua URLs de imagens ou use suas próprias:
```html
<img src="sua-imagem.jpg">
```

---

## 📱 Responsividade

Todos os templates são **mobile-first**:
- Usam `viewport` meta tag
- Grid flexível
- Botões grandes (fácil toque)
- Formulários com campos full-width

---

## 🛠️ Integração Backend

### Formulários
```html
<form action="/api/submit" method="POST">
  <!-- campos -->
</form>
```

### Landing Pages
```html
<a href="/cadastro" class="cta">Começar</a>
```

---

## 📂 Estrutura de Pastas

```
claw-knowledge-hub/
└── frontend/
    └── test-pages/
        ├── forms/
        │   ├── form-1.html
        │   └── ...form-30.html
        ├── landing-pages/
        │   ├── landing-1.html
        │   ├── lp1.html (importados)
        │   └── ...total 51 arquivos
        └── heroes/
            ├── hero-1.html
            └── ...hero-30.html
```

---

## 🚀 Deploy

Para servir localmente:
```bash
cd claw-knowledge-hub/frontend
npx serve .
```

Acesso: http://localhost:3000/test-pages/

---

## 📝 Licença

Uso livre. Adapte conforme necessidade.

---

**Gerado por Claw Knowledge Hub** | Total: 111 templates
