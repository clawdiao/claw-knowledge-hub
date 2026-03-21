// Claw Knowledge Nexus — Backend
// Sistema de Grupo de Estudos Universal

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { Pool } from 'pg';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

// Middlewares
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests'
});
app.use('/api/', limiter);

// Servir frontend estático
app.use(express.static(path.join(__dirname, '../frontend')));

// ============================================
// BANCO DE DADOS
// ============================================
const pool = new Pool({
  connectionString: process.env.NEONDB_URL || process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false, sslmode: 'require' } : false,
  max: 20,
  idleTimeoutMillis: 30000,
});

pool.on('connect', () => console.log('✅ Connected to database'));

// ============================================
// ROTAS DA API
// ============================================

// Health
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected', timestamp: new Date().toISOString() });
  } catch (err) {
    res.status(500).json({ status: 'error', database: 'disconnected', error: err.message });
  }
});

// ============================================
// CATEGORIAS DE ESTUDO
// ============================================

// Listar todas as categorias
app.get('/api/categories', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT c.*, 
             COUNT(r.id) as resource_count,
             COALESCE(AVG(r.difficulty), 0) as avg_difficulty
      FROM categories c
      LEFT JOIN resources r ON c.id = r.category_id
      GROUP BY c.id
      ORDER BY c.order_index, c.name
    `);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Criar categoria (admin)
app.post('/api/categories', async (req, res) => {
  const { name, description, icon, color, order_index } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO categories (name, description, icon, color, order_index) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name, description, icon, color, order_index || 0]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================
// RECURSOS DE ESTUDO
// ============================================

// Listar recursos (filtrados por categoria, tag, search)
app.get('/api/resources', async (req, res) => {
  const { category_id, tags, search, limit = 50, offset = 0 } = req.query;
  try {
    let query = `
      SELECT r.*, c.name as category_name, c.icon as category_icon
      FROM resources r
      JOIN categories c ON r.category_id = c.id
      WHERE 1=1
    `;
    const params = [];

    if (category_id) {
      query += ` AND r.category_id = $${params.length + 1}`;
      params.push(category_id);
    }
    if (search) {
      query += ` AND (r.title ILIKE $${params.length + 1} OR r.description ILIKE $${params.length + 1})`;
      params.push(`%${search}%`);
    }
    if (tags) {
      const tagArray = tags.split(',');
      query += ` AND r.tags && $${params.length + 1}`;
      params.push(tagArray);
    }

    query += ` ORDER BY r.created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(parseInt(limit), parseInt(offset));

    const result = await pool.query(query, params);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Criar recurso (admin)
app.post('/api/resources', async (req, res) => {
  const {
    title,
    description,
    category_id,
    type,
    url,
    content, // markdown content
    duration_minutes,
    difficulty = 1,
    tags = []
  } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO resources (title, description, category_id, type, url, content, duration_minutes, difficulty, tags)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [title, description, category_id, type, url, content, duration_minutes, difficulty, tags]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================
// PROGRESSO DO USUÁRIO
// ============================================

// Registrar estudo de recurso
app.post('/api/progress', async (req, res) => {
  const { resource_id, user_id = 'default', status = 'completed', time_spent_minutes, notes } = req.body;
  try {
    // Verificar se já existe
    const existing = await pool.query(
      'SELECT * FROM user_progress WHERE resource_id = $1 AND user_id = $2',
      [resource_id, user_id]
    );

    if (existing.rows.length > 0) {
      // Atualizar
      const result = await pool.query(
        `UPDATE user_progress 
         SET status = $1, time_spent_minutes = $2, notes = $3, completed_at = CASE WHEN $1 = 'completed' THEN NOW() ELSE completed_at END, updated_at = NOW()
         WHERE resource_id = $4 AND user_id = $5
         RETURNING *`,
        [status, time_spent_minutes, notes, resource_id, user_id]
      );
      return res.json({ success: true, data: result.rows[0] });
    } else {
      // Inserir novo
      const result = await pool.query(
        `INSERT INTO user_progress (resource_id, user_id, status, time_spent_minutes, notes)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [resource_id, user_id, status, time_spent_minutes, notes]
      );
      // Adicionar XP ao usuário (simplificado)
      await pool.query(
        'UPDATE users SET xp = xp + 10 WHERE id = $1',
        [user_id]
      );
      return res.status(201).json({ success: true, data: result.rows[0] });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Obter progresso do usuário
app.get('/api/progress/:userId', async (req, res) => {
  const { userId } = req.params;
  try {
    const result = await pool.query(`
      SELECT 
        p.*,
        r.title as resource_title,
        r.duration_minutes,
        c.name as category_name
      FROM user_progress p
      JOIN resources r ON p.resource_id = r.id
      JOIN categories c ON r.category_id = c.id
      WHERE p.user_id = $1
      ORDER BY p.updated_at DESC
    `, [userId]);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================
// SISTEMA DE BADGES
// ============================================

// Listar badges disponíveis
app.get('/api/badges', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM badges ORDER BY difficulty, name');
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Badges do usuário
app.get('/api/badges/:userId', async (req, res) => {
  const { userId } = req.params;
  try {
    const result = await pool.query(`
      SELECT b.*, ub.earned_at
      FROM badges b
      JOIN user_badges ub ON b.id = ub.badge_id
      WHERE ub.user_id = $1
      ORDER BY ub.earned_at DESC
    `, [userId]);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================
// FÓRUM / DISCUSSÃO
// ============================================

// Listar discussões
app.get('/api/discussions', async (req, res) => {
  const { category_id, limit = 20 } = req.query;
  try {
    let query = `
      SELECT d.*, u.username as author_name,
             COUNT(c.id) as comment_count
      FROM discussions d
      LEFT JOIN users u ON d.user_id = u.id
      LEFT JOIN comments c ON d.id = c.discussion_id
      WHERE 1=1
    `;
    const params = [];
    if (category_id) {
      query += ` AND d.category_id = $${params.length + 1}`;
      params.push(category_id);
    }
    query += ` GROUP BY d.id, u.username ORDER BY d.created_at DESC LIMIT $${params.length + 1}`;
    params.push(parseInt(limit));

    const result = await pool.query(query, params);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Criar discussão
app.post('/api/discussions', async (req, res) => {
  const { title, content, category_id, user_id = 'anonymous', tags = [] } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO discussions (title, content, category_id, user_id, tags)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [title, content, category_id, user_id, tags]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Comentários
app.get('/api/comments/:discussionId', async (req, res) => {
  const { discussionId } = req.params;
  try {
    const result = await pool.query(`
      SELECT c.*, u.username as author_name
      FROM comments c
      LEFT JOIN users u ON c.user_id = u.id
      WHERE c.discussion_id = $1
      ORDER BY c.created_at ASC
    `, [discussionId]);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/comments', async (req, res) => {
  const { discussion_id, user_id = 'anonymous', content } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO comments (discussion_id, user_id, content) VALUES ($1, $2, $3) RETURNING *',
      [discussion_id, user_id, content]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================
// CALENDÁRIO DE ESTUDOS
// ============================================

app.get('/api/calendar', async (req, res) => {
  const { start_date, end_date } = req.query;
  try {
    let query = 'SELECT * FROM calendar_events WHERE 1=1';
    const params = [];
    if (start_date) {
      query += ` AND event_date >= $${params.length + 1}`;
      params.push(start_date);
    }
    if (end_date) {
      query += ` AND event_date <= $${params.length + 1}`;
      params.push(end_date);
    }
    query += ' ORDER BY event_date ASC';
    const result = await pool.query(query, params);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/calendar', async (req, res) => {
  const { title, description, event_date, duration_minutes, category_id, recurring } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO calendar_events (title, description, event_date, duration_minutes, category_id, recurring)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [title, description, event_date, duration_minutes, category_id, recurring]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================
// DASHBOARD DE MÉTRICAS DO GRUPO
// ============================================

app.get('/api/dashboard/stats', async (req, res) => {
  try {
    const [
      totalResources,
      totalCategories,
      totalProgress,
      activeUsers,
      avgProgress,
      popularCategories
    ] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM resources'),
      pool.query('SELECT COUNT(*) FROM categories'),
      pool.query('SELECT COUNT(*) FROM user_progress WHERE status = $1', ['completed']),
      pool.query('SELECT COUNT(DISTINCT user_id) FROM user_progress'),
      pool.query('SELECT AVG(percentage_completed) FROM user_progress'),
      pool.query(`
        SELECT c.name, COUNT(r.id) as resource_count
        FROM categories c
        LEFT JOIN resources r ON c.id = r.category_id
        GROUP BY c.id
        ORDER BY resource_count DESC
        LIMIT 5
      `)
    ]);

    res.json({
      success: true,
      data: {
        totalResources: parseInt(totalResources.rows[0].count),
        totalCategories: parseInt(totalCategories.rows[0].count),
        completedStudies: parseInt(totalProgress.rows[0].count),
        activeUsers: parseInt(activeUsers.rows[0].count),
        averageProgress: parseFloat(avgProgress.rows[0].avg || 0).toFixed(1),
        popularCategories: popularCategories.rows
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Search global
app.get('/api/search', async (req, res) => {
  const { q } = req.query;
  if (!q || q.length < 2) {
    return res.json({ success: true, data: { resources: [], discussions: [] } });
  }

  try {
    const [resources, discussions] = await Promise.all([
      pool.query(`
        SELECT r.*, c.name as category_name
        FROM resources r
        JOIN categories c ON r.category_id = c.id
        WHERE r.title ILIKE $1 OR r.description ILIKE $1 OR r.content ILIKE $1
        ORDER BY r.created_at DESC
        LIMIT 10
      `, [`%${q}%`]),
      pool.query(`
        SELECT d.*, c.name as category_name
        FROM discussions d
        JOIN categories c ON d.category_id = c.id
        WHERE d.title ILIKE $1 OR d.content ILIKE $1
        ORDER BY d.created_at DESC
        LIMIT 10
      `, [`%${q}%`])
    ]);

    res.json({
      success: true,
      data: {
        resources: resources.rows,
        discussions: discussions.rows
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================
// ERROR HANDLING
// ============================================
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

// ============================================
// START
// ============================================
app.listen(PORT, () => {
  console.log(`🚀 Claw Knowledge Hub rodando na porta ${PORT}`);
  console.log(`📊 Health: http://localhost:${PORT}/api/health`);
});
