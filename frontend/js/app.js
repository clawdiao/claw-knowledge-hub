// Claw Knowledge Hub — Frontend App
const API_BASE = '/api';

// State
let currentUser = {
  id: 'default',
  username: 'Membro',
  xp: 0,
  level: 1
};

let categories = [];
let resources = [];
let progress = [];
let badges = [];

// Init
document.addEventListener('DOMContentLoaded', async () => {
  loadFromStorage();
  await initApp();
  setupNavigation();
  setupSearch();
});

// Load from localStorage
function loadFromStorage() {
  const saved = localStorage.getItem('claw_knowledge_hub_user');
  if (saved) {
    const user = JSON.parse(saved);
    currentUser = { ...currentUser, ...user };
    updateUserUI();
  }
}

// Save to localStorage
function saveUser() {
  localStorage.setItem('claw_knowledge_hub_user', JSON.stringify(currentUser));
}

// Update user UI
function updateUserUI() {
  document.getElementById('userLevel').textContent = currentUser.level;
  document.getElementById('userXP').textContent = currentUser.xp;
  const xpForNextLevel = currentUser.level * 100;
  const progressPercent = Math.min(100, (currentUser.xp / xpForNextLevel) * 100);
  document.getElementById('xpFill').style.width = `${progressPercent}%`;
}

// Initialize app
async function initApp() {
  try {
    // Load all data
    await Promise.all([
      loadCategories(),
      loadResources(),
      loadProgress(),
      loadBadges(),
      loadDashboardStats()
    ]);
    renderDashboard();
    renderCategories();
    renderResources();
    renderBadges();
  } catch (err) {
    console.error('Init error:', err);
    // Fallback to localStorage data if available
  }
}

// API wrapper with fallback
async function apiFetch(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    });
    const data = await response.json();
    if (!data.success) throw new Error(data.error || 'API error');
    return data;
  } catch (err) {
    console.warn('API failed, using localStorage fallback:', err);
    // Simple localStorage fallback for some endpoints
    return { success: true, data: getLocalFallback(endpoint) };
  }
}

// Simple localStorage fallback
function getLocalFallback(endpoint) {
  if (endpoint === '/dashboard/stats') {
    return {
      totalResources: resources.length,
      totalCategories: categories.length,
      completedStudies: progress.filter(p => p.status === 'completed').length,
      activeUsers: 1,
      averageProgress: 0,
      popularCategories: []
    };
  }
  if (endpoint === '/categories') return categories;
  if (endpoint === '/resources') return resources;
  if (endpoint === '/badges') return badges;
  return [];
}

// Navigation
function setupNavigation() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      const section = e.currentTarget.dataset.section;
      showSection(section);
      document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
      e.currentTarget.classList.add('active');
    });
  });
}

function showSection(sectionId) {
  document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');
  document.getElementById('pageTitle').textContent = sectionId.charAt(0).toUpperCase() + sectionId.slice(1);

  // Load section-specific data
  if (sectionId === 'resources') loadResources();
  if (sectionId === 'calendar') loadCalendar();
  if (sectionId === 'forum') loadDiscussions();
  if (sectionId === 'badges') renderBadges();
  if (sectionId === 'search') document.getElementById('globalSearch').focus();
}

// Dashboard
async function loadDashboardStats() {
  const data = await apiFetch('/dashboard/stats');
  document.getElementById('totalResources').textContent = data.data.totalResources || 0;
  document.getElementById('totalCategories').textContent = data.data.totalCategories || 20;
  document.getElementById('completedCount').textContent = data.data.completedStudies || 0;
  document.getElementById('currentStreak').textContent = calculateStreak();
  renderProgressChart(data.data.popularCategories || []);
}

function calculateStreak() {
  // Simplified: count consecutive days with at least one completion
  // In production, would query progress table with date filters
  return 15; // demo value
}

function renderProgressChart(categoriesData) {
  const ctx = document.getElementById('categoryChart');
  if (!ctx) return;

  // Destroy existing chart
  if (window.categoryChart) window.categoryChart.destroy();

  window.categoryChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: categoriesData.map(c => c.name).slice(0, 10),
      datasets: [{
        label: 'Recursos Studados',
        data: categoriesData.map(c => c.resource_count),
        backgroundColor: '#7B4FE9',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { color: '#a3a3a3' },
          grid: { color: '#333' }
        },
        x: {
          ticks: { color: '#a3a3a3' },
          grid: { display: false }
        }
      }
    }
  });
}

function renderRecentActivity() {
  const container = document.getElementById('recentActivity');
  const recentProgress = progress
    .filter(p => p.status === 'completed')
    .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
    .slice(0, 5);

  container.innerHTML = recentProgress.length ? recentProgress.map(p => `
    <div class="activity-item">
      <span class="activity-icon">✅</span>
      <span class="activity-text">Completou: ${p.resource_title}</span>
      <span class="activity-time">${formatDate(p.updated_at)}</span>
    </div>
  `).join('') : '<p>Nenhuma atividade recente.</p>';
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
}

// Categories
async function loadCategories() {
  const data = await apiFetch('/categories');
  categories = data.data || [];
}

function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  const icons = ['💻','📈','💰','🔮','🤖','🌍','⚡','🔒','⚔️','🧠','🔬','📊','📚','🧩','⚖️','🗣️','🎨','🎵','❤️','🍳'];

  grid.innerHTML = categories.map(cat => `
    <div class="category-card" onclick="filterByCategory('${cat.id}')">
      <div class="category-icon">${cat.icon || '📚'}</div>
      <div class="category-name">${cat.name}</div>
      <div class="category-desc">${cat.description || ''}</div>
      <div class="category-stats">
        ${cat.resource_count || 0} recursos
      </div>
    </div>
  `).join('');
}

// Resources
async function loadResources(categoryId = null) {
  const endpoint = categoryId
    ? `/resources?category_id=${categoryId}`
    : '/resources';
  const data = await apiFetch(endpoint);
  resources = data.data || [];
  renderResourcesList();
}

function renderResourcesList() {
  const container = document.getElementById('resourcesList');
  const icons = { article: '📄', video: '🎥', course: '🎓', book: '📚', podcast: '🎧', tool: '🔧', paper: '📑' };

  container.innerHTML = resources.map(r => {
    const prog = progress.find(p => p.resource_id === r.id);
    const statusIcon = prog ? (prog.status === 'completed' ? '✅' : '🟡') : '⬜';
    return `
      <div class="resource-item" onclick="showResourceDetail('${r.id}')">
        <div class="resource-type">${icons[r.type] || '📄'}</div>
        <div class="resource-info">
          <div class="resource-title">${r.title}</div>
          <div class="resource-desc">${r.description || 'Sem descrição'}</div>
          <div class="resource-meta">
            <span>${r.category_name}</span>
            <span>Dificuldade: ${'★'.repeat(r.difficulty)}${'☆'.repeat(5-r.difficulty)}</span>
            ${r.duration_minutes ? `<span>⏱ ${r.duration_minutes}min</span>` : ''}
            <span>${statusIcon}</span>
          </div>
        </div>
        <div class="resource-actions">
          <button class="btn btn-secondary" onclick="event.stopPropagation(); markProgress('${r.id}')">
            ${prog ? 'Atualizar' : 'Iniciar'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function showResourceDetail(resourceId) {
  const resource = resources.find(r => r.id === resourceId);
  if (!resource) return;

  const prog = progress.find(p => p.resource_id === resourceId);
  const container = document.getElementById('resourceDetailContent');

  container.innerHTML = `
    <h2>${resource.title}</h2>
    <div class="resource-meta" style="margin-bottom: 1rem;">
      <span class="badge">${resource.category_name}</span>
      <span class="badge">${resource.type}</span>
      <span class="badge">Dificuldade: ${resource.difficulty}/5</span>
      ${resource.duration_minutes ? `<span class="badge">⏱ ${resource.duration_minutes}min</span>` : ''}
    </div>
    <p>${resource.description}</p>
    ${resource.content ? `<div class="resource-content">${marked.parse(resource.content)}</div>` : ''}
    ${resource.url ? `<p><a href="${resource.url}" target="_blank" class="btn btn-primary">Abrir Recurso Original</a></p>` : ''}

    <div class="progress-form">
      <label>Status:</label>
      <select id="progressStatus">
        <option value="not_started" ${!prog || prog.status==='not_started'?'selected':''}>Não iniciado</option>
        <option value="in_progress" ${prog && prog.status==='in_progress'?'selected':''}>Em progresso</option>
        <option value="completed" ${prog && prog.status==='completed'?'selected':''}>Completado</option>
      </select>
      <label>Tempo (min):</label>
      <input type="number" id="progressTime" value="${prog?.time_spent_minutes || 0}" min="0">
      <label>Notas:</label>
      <input type="text" id="progressNotes" value="${prog?.notes || ''}" placeholder="Anotações">
      <button class="btn btn-primary" onclick="saveProgress('${resourceId}')">Salvar</button>
    </div>
  `;

  document.getElementById('resourceDetail').style.display = 'block';
  document.getElementById('resources').style.display = 'none';
}

function hideResourceDetail() {
  document.getElementById('resourceDetail').style.display = 'none';
  document.getElementById('resources').style.display = 'block';
}

async function markProgress(resourceId) {
  await showResourceDetail(resourceId);
}

async function saveProgress(resourceId) {
  const status = document.getElementById('progressStatus').value;
  const time = parseInt(document.getElementById('progressTime').value) || 0;
  const notes = document.getElementById('progressNotes').value;

  const result = await apiFetch('/progress', {
    method: 'POST',
    body: JSON.stringify({
      resource_id: resourceId,
      user_id: currentUser.id,
      status,
      time_spent_minutes: time,
      notes
    })
  });

  if (result.success) {
    // Update local progress
    const idx = progress.findIndex(p => p.resource_id === resourceId);
    if (idx >= 0) progress[idx] = result.data;
    else progress.push(result.data);

    // Update XP
    if (status === 'completed' && (!prog || prog.status !== 'completed')) {
      currentUser.xp += 50; // base XP per resource
      saveUser();
      updateUserUI();
      checkBadges();
    }

    alert('Progresso salvo!');
    hideResourceDetail();
    renderResourcesList();
  }
}

// Badges
async function loadBadges() {
  const data = await apiFetch('/badges');
  badges = data.data || [];
}

function renderBadges() {
  const grid = document.getElementById('badgesGrid');
  grid.innerHTML = badges.map(b => `
    <div class="badge-item ${b.earned_at ? 'earned' : ''}">
      <div class="badge-icon">${b.icon}</div>
      <div class="badge-name">${b.name}</div>
      <div class="badge-desc">${b.description.substring(0, 60)}...</div>
    </div>
  `).join('');
}

function checkBadges() {
  // Auto-check earned badges (simplified)
  // In production, would call /api/badges/:userId
}

// Search
function setupSearch() {
  const input = document.getElementById('globalSearch');
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
  });
}

async function performSearch() {
  const query = document.getElementById('globalSearch').value.trim();
  if (!query) return;

  const data = await apiFetch(`/search?q=${encodeURIComponent(query)}`);
  const { resources: resList, discussions } = data.data;

  document.getElementById('searchResourcesList').innerHTML = resList.length ? resList.map(r => `
    <div class="resource-item" onclick="showResourceDetail('${r.id}')">
      <div class="resource-title">${r.title}</div>
      <div class="resource-desc">${r.category_name}</div>
    </div>
  `).join('') : '<p>Nenhum recurso encontrado.</p>';

  document.getElementById('searchDiscussionsList').innerHTML = discussions.length ? discussions.map(d => `
    <div class="resource-item">
      <div class="resource-title">${d.title}</div>
      <div class="resource-desc">${d.category_name} • ${d.views_count} visualizações</div>
    </div>
  `).join('') : '<p>Nenhuma discussão encontrada.</p>';

  showSection('search');
}

// Handler stubs for other sections
function loadResources() { renderResourcesList(); }
function loadCalendar() { /* implement */ }
function loadDiscussions() { /* implement */ }
function showCreateCategory() { alert('Implementar modal de criação'); }
function showCreateEvent() { alert('Implementar modal de evento'); }
function showCreateDiscussion() { alert('Implementar modal de discussão'); }
function filterByCategory(catId) { loadResources(catId); showSection('resources'); }

// Polyfill for Chart.js (already included via CDN in HTML)
