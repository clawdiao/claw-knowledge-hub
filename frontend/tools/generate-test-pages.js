// Generate Test Pages — Cria 90 páginas de teste (30 forms, 30 landing, 30 heroes)
import { writeFileSync, mkdirSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../test-pages');

function ensureDir(dir) {
  try { mkdirSync(dir, { recursive: true }); } catch (e) {}
}

function createForm(id, name) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Formulário: ${name}</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 800px; margin: 2rem auto; padding: 1rem; background: #f5f5f5; }
    .form-card { background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    h1 { color: #333; margin-bottom: 1rem; }
    label { display: block; margin-top: 1rem; font-weight: 500; }
    input, select, textarea { width: 100%; padding: 0.5rem; margin-top: 0.5rem; border: 1px solid #ddd; border-radius: 6px; font-size: 1rem; }
    button { background: #2563eb; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 6px; cursor: pointer; margin-top: 1.5rem; font-size: 1rem; }
    button:hover { background: #1d4ed8; }
  </style>
</head>
<body>
  <div class="form-card">
    <h1>📝 Formulário: ${name}</h1>
    <form>
      <label>Nome completo</label>
      <input type="text" placeholder="Digite seu nome" required>

      <label>Email</label>
      <input type="email" placeholder="seu@email.com" required>

      <label>Telefone</label>
      <input type="tel" placeholder="(00) 00000-0000">

      <label>Assunto</label>
      <select>
        <option>Geral</option>
        <option>Suporte</option>
        <option>Vendas</option>
        <option>Parcerias</option>
      </select>

      <label>Mensagem</label>
      <textarea rows="5" placeholder="Escreva sua mensagem..."></textarea>

      <button type="submit">Enviar</button>
    </form>
  </div>
</body>
</html>`;
}

function createLandingPage(id, name) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Landing Page: ${name}</title>
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; }
    .hero { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 4rem 2rem; text-align: center; }
    .hero h1 { font-size: 2.5rem; margin: 0 0 1rem 0; }
    .hero p { font-size: 1.25rem; opacity: 0.9; max-width: 600px; margin: 0 auto 2rem; }
    .cta { background: #f59e0b; color: white; padding: 1rem 2rem; border: none; border-radius: 8px; font-size: 1.1rem; cursor: pointer; text-decoration: none; display: inline-block; }
    .cta:hover { background: #d97706; }
    .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; padding: 3rem 2rem; max-width: 1000px; margin: 0 auto; }
    .feature { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    .feature h3 { margin-top: 0; color: #667eea; }
    footer { text-align: center; padding: 2rem; background: #1f2937; color: #9ca3af; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>${name}</h1>
    <p>Transforme sua experiência com nossa solução premium. Resultados reais, rapidez e eficiência.</p>
    <a href="#cadastro" class="cta">Começar Agora</a>
  </section>

  <section class="features" id="cadastro">
    <div class="feature">
      <h3>⚡ Rápido</h3>
      <p>Processamento em tempo real com alta performance.</p>
    </div>
    <div class="feature">
      <h3>🔒 Seguro</h3>
      <p>Seus dados protegidos com criptografia de ponta.</p>
    </div>
    <div class="feature">
      <h3>📈 Escalável</h3>
      <p>Cresça sem limites, do pequeno ao enterprise.</p>
    </div>
  </section>

  <footer>
    <p>&copy; 2025 Claw Knowledge Hub — Todos os direitos reservados.</p>
  </footer>
</body>
</html>`;
}

function createHero(id, name) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hero Section: ${name}</title>
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; }
    .hero {
      min-height: 80vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
      color: white;
      text-align: center;
      padding: 2rem;
    }
    .hero-content { max-width: 800px; }
    .hero h1 { font-size: 3rem; margin: 0 0 1rem 0; line-height: 1.2; }
    .hero p { font-size: 1.25rem; opacity: 0.9; margin-bottom: 2rem; }
    .btn {
      background: #10b981;
      color: white;
      padding: 1rem 2rem;
      border: none;
      border-radius: 8px;
      font-size: 1.1rem;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
      margin: 0.5rem;
    }
    .btn:hover { background: #059669; }
    .btn-secondary { background: transparent; border: 2px solid white; }
    .btn-secondary:hover { background: white; color: #1e3a8a; }
    nav { background: #0f172a; padding: 1rem; display: flex; justify-content: space-between; align-items: center; }
    nav a { color: white; text-decoration: none; margin-left: 1.5rem; font-weight: 500; }
  </style>
</head>
<body>
  <nav>
    <div style="font-weight: bold; font-size: 1.25rem;">LOGO</div>
    <div>
      <a href="#features">Recursos</a>
      <a href="#pricing">Preços</a>
      <a href="#contact">Contato</a>
    </div>
  </nav>

  <section class="hero">
    <div class="hero-content">
      <h1>${name}</h1>
      <p>A solução definitiva para escalar seus resultados com tecnologia de ponta e design intuitivo.</p>
      <div>
        <a href="#get-started" class="btn">Começar Gratuitamente</a>
        <a href="#demo" class="btn btn-secondary">Ver Demonstração</a>
      </div>
    </div>
  </section>
</body>
</html>`;
}

// Generate
ensureDir(path.join(OUT_DIR, 'forms'));
ensureDir(path.join(OUT_DIR, 'landing-pages'));
ensureDir(path.join(OUT_DIR, 'heroes'));

// 30 forms
for (let i = 1; i <= 30; i++) {
  const name = `Formulário Template ${i}`;
  const file = path.join(OUT_DIR, 'forms', `form-${i}.html`);
  writeFileSync(file, createForm(i, name));
}

// 30 landing pages
for (let i = 1; i <= 30; i++) {
  const name = `Landing Page Template ${i}`;
  const file = path.join(OUT_DIR, 'landing-pages', `landing-${i}.html`);
  writeFileSync(file, createLandingPage(i, name));
}

// 30 heroes
for (let i = 1; i <= 30; i++) {
  const name = `Hero Section Template ${i}`;
  const file = path.join(OUT_DIR, 'heroes', `hero-${i}.html`);
  writeFileSync(file, createHero(i, name));
}

console.log('✅ Generated 90 test pages!');
console.log(`   - 30 forms: test-pages/forms/form-*.html`);
console.log(`   - 30 landing pages: test-pages/landing-pages/landing-*.html`);
console.log(`   - 30 heroes: test-pages/heroes/hero-*.html`);
