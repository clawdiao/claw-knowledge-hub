-- Claw Knowledge Hub — Database Schema
-- Execute este SQL no NeonDB para criar todas as tabelas

-- Habilitar extensões
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================
-- USERS (membros do grupo)
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE,
  full_name VARCHAR(255),
  avatar_url TEXT,
  role VARCHAR(50) DEFAULT 'member', -- admin, moderator, member
  xp INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- CATEGORIES (áreas de estudo)
-- ============================================
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  icon VARCHAR(100),
  color VARCHAR(20),
  order_index INTEGER DEFAULT 0,
  parent_category_id UUID REFERENCES categories(id),
  is_active BOOLEAN DEFAULT true,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert default categories (programação, marketing, vendas, etc.)
INSERT INTO categories (name, description, icon, color, order_index) VALUES
  ('Programação', 'Linguagens, frameworks, arquitetura de software, algoritmos', '💻', '#3B82F6', 1),
  ('Marketing', 'Estratégias de mercado, branding, growth hacking, SEO', '📈', '#10B981', 2),
  ('Vendas', 'Técnicas de vendas, funil, closing, persuasão', '💰', '#F59E0B', 3),
  ('Técnicas Neurais', 'Redes neurais, deep learning, modelos, arquiteturas', '🔮', '#8B5CF6', 4),
  ('Inteligência Artificial', 'IA geral, generative AI, prompt engineering, agentes', '🤖', '#EF4444', 5),
  ('Geopolítica', 'Relações internacionais, conflitos, alianças, poder global', '🌍', '#06B6D4', 6),
  ('Tecnologias', 'Hardware, inovações, trend analysis, futuristic tech', '⚡', '#6366F1', 7),
  ('Segurança', 'Cybersecurity, ethical hacking, threat intelligence', '🔒', '#DC2626', 8),
  ('Invasão & Pentest', 'Penetration testing, exploit development, reverse engineering', '⚔️', '#991B1B', 9),
  ('Filosofia', 'Pensamento crítico, ética, epistemologia, lógica', '🧠', '#4B5563', 10),
  ('Ciência', 'Física, matemática, biologia, pesquisa científica', '🔬', '#0891B2', 11),
  ('Economia', 'Macro/microeconomia, mercados, finanças', '📊', '#059669', 12),
  ('História', 'Eventos históricos, civilizações, evolução social', '📚', '#7C3AED', 13),
  ('Psicologia', 'Comportamento humano, cognição, neuromarketing', '🧩', '#9D174D', 14),
  ('Direito', 'Legislação, jurisprudência, direitos digitais', '⚖️', '#1D4ED8', 15),
  ('Linguagens', 'Aprendizado de idiomas, comunicação, tradução', '🗣️', '#EA580C', 16),
  ('Arte & Design', 'Criatividade, UI/UX, branding, estética', '🎨', '#BE185D', 17),
  ('Música', 'Teoria musical, produção audio, sound design', '🎵', '#A855F7', 18),
  ('Saúde', 'Medicina, nutrição, fitness, bem-estar mental', '❤️', '#E11D48', 19),
  ('Culinária', 'Gastronomia, técnicas culinárias, food science', '🍳', '#D97706', 20)
ON CONFLICT (name) DO NOTHING;

-- ============================================
// RESOURCES (recursos de estudo)
-- ============================================
CREATE TABLE IF NOT EXISTS resources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  description TEXT,
  category_id UUID NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  type VARCHAR(100) NOT NULL, -- 'article', 'video', 'course', 'book', 'podcast', 'tool', 'paper'
  url TEXT,
  content TEXT, -- Conteúdo embedado (markdown)
  duration_minutes INTEGER,
  difficulty INTEGER DEFAULT 1, -- 1 a 5
  tags TEXT[] DEFAULT '{}',
  language VARCHAR(10) DEFAULT 'pt',
  author VARCHAR(255),
  source VARCHAR(255), -- website, book title, etc.
  completion_time_estimate_minutes INTEGER,
  prerequisites UUID[], -- Array de resource IDs
  is_active BOOLEAN DEFAULT true,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Índices
CREATE INDEX IF NOT EXISTS idx_resources_category ON resources(category_id);
CREATE INDEX IF NOT EXISTS idx_resources_type ON resources(type);
CREATE INDEX IF NOT EXISTS idx_resources_tags ON resources USING GIN(tags);
CREATE INDEX IF NOT EXISTS idx_resources_difficulty ON resources(difficulty);

-- ============================================
// USER_PROGRESS (progresso de cada membro)
-- ============================================
CREATE TABLE IF NOT EXISTS user_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  resource_id UUID NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  status VARCHAR(50) DEFAULT 'not_started', -- 'not_started', 'in_progress', 'completed', 'skipped'
  progress_percentage INTEGER DEFAULT 0,
  time_spent_minutes INTEGER DEFAULT 0,
  notes TEXT,
  rating INTEGER, -- 1 a 5 estrelas
  difficulty_rating INTEGER, -- 1 a 5
  custom_data JSONB DEFAULT '{}',
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, resource_id)
);

-- Índices
CREATE INDEX IF NOT EXISTS idx_progress_user ON user_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_progress_resource ON user_progress(resource_id);
CREATE INDEX IF NOT EXISTS idx_progress_status ON user_progress(status);

-- ============================================
// BADGES (conquistas)
-- ============================================
CREATE TABLE IF NOT EXISTS badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  icon VARCHAR(100),
  category VARCHAR(100), -- 'progress', 'streak', 'social', 'special'
  criteria JSONB NOT NULL, -- { "type": "resources_completed", "count": 10, "category_id": null }
  difficulty INTEGER DEFAULT 1, -- 1 a 5
  points_awarded INTEGER DEFAULT 100,
  is_hidden BOOLEAN DEFAULT false,
  image_url TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert default badges
INSERT INTO badges (name, description, icon, category, criteria, difficulty, points_awarded) VALUES
  ('Primeiro Passo', 'Completou seu primeiro recurso de estudo', '👣', 'progress', '{"type": "first_completion"}', 1, 50),
  ('Maratonista', 'Estudou por 10 horas no total', '🏃', 'streak', '{"type": "total_hours", "hours": 10}', 2, 200),
  ('Explorador', 'Explorou 5 categorias diferentes', '🧭', 'progress', '{"type": "categories_explored", "count": 5}', 2, 150),
  ('Aprendiz Rápido', 'Completou 20 recursos em menos de uma semana', '⚡', 'streak', '{"type": "fast_completion", "count": 20, "days": 7}', 3, 300),
  ('Mestre da Persistência', 'Manteve streak de estudo por 30 dias consecutivos', '🔥', 'streak', '{"type": "study_streak", "days": 30}', 5, 1000),
  ('Polímata', 'Teve progresso em 10+ categorias diferentes', '🎭', 'progress', '{"type": "categories_explored", "count": 10}', 4, 500),
  ('Colecionador de Badges', 'Earned 20 badges diferentes', '🏆', 'special', '{"type": "badges_earned", "count": 20}', 4, 400),
  (' Mentor', 'Ajudou outros membros com 50+ comentários úteis', '🎓', 'social', '{"type": "helpful_comments", "count": 50}', 3, 250),
  ('Velho da Vela', 'Passou a madrugada estudando (completou recurto entre 2h-5h)', '🕯️', 'special', '{"type": "night_owl"}', 2, 100),
  ('Grão-Mestre', 'Completou 100 recursos de estudo', '🎯', 'progress', '{"type": "resources_completed", "count": 100}', 5, 2000),
  ('Networker', 'Participou de 50 discussões diferentes', '🌐', 'social', '{"type": "discussions_participated", "count": 50}', 3, 350),
  ('Early Bird', 'Estudou pela manhã por 15 dias consecutivos (6h-9h)', '🐦', 'streak', '{"type": "morning_streak", "days": 15}', 2, 150),
  (' especialista em IA', 'Completou todos os recursos da categoria IA', '🤖', 'progress', '{"type": "category_completion", "category": "Inteligência Artificial"}', 5, 800),
  ('Hacker Ético', 'Completou todos os recursos de segurança e hacking', '🔓', 'progress', '{"type": "category_completion", "category": "Segurança"}', 5, 800),
  (' Estrategista', 'Completou todos os recursos de marketing e vendas', '📊', 'progress', '{"type": "category_completion", "category": "Marketing"}', 4, 600)
ON CONFLICT (name) DO NOTHING;

-- ============================================
// USER_BADGES (conquistas do usuário)
-- ============================================
CREATE TABLE IF NOT EXISTS user_badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  badge_id UUID NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
  earned_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, badge_id)
);

-- ============================================
// DISCUSSIONS (fórum)
-- ============================================
CREATE TABLE IF NOT EXISTS discussions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  content TEXT NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  tags TEXT[] DEFAULT '{}',
  is_pinned BOOLEAN DEFAULT false,
  is_locked BOOLEAN DEFAULT false,
  views_count INTEGER DEFAULT 0,
  upvotes INTEGER DEFAULT 0,
  downvotes INTEGER DEFAULT 0,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Índices
CREATE INDEX IF NOT EXISTS idx_discussions_category ON discussions(category_id);
CREATE INDEX IF NOT EXISTS idx_discussions_user ON discussions(user_id);
CREATE INDEX IF NOT EXISTS idx_discussions_created ON discussions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_discussions_tags ON discussions USING GIN(tags);

-- ============================================
// COMMENTS (comentários)
-- ============================================
CREATE TABLE IF NOT EXISTS comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  discussion_id UUID NOT NULL REFERENCES discussions(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  content TEXT NOT NULL,
  parent_comment_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  upvotes INTEGER DEFAULT 0,
  downvotes INTEGER DEFAULT 0,
  is_deleted BOOLEAN DEFAULT false,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_comments_discussion ON comments(discussion_id);
CREATE INDEX IF NOT EXISTS idx_comments_parent ON comments(parent_comment_id);
CREATE INDEX IF NOT EXISTS idx_comments_user ON comments(user_id);

-- ============================================
// CALENDAR_EVENTS (eventos de estudo)
-- ============================================
CREATE TABLE IF NOT EXISTS calendar_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(500) NOT NULL,
  description TEXT,
  event_date TIMESTAMP NOT NULL,
  duration_minutes INTEGER DEFAULT 60,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  resource_id UUID REFERENCES resources(id) ON DELETE SET NULL,
  recurring VARCHAR(50), -- 'daily', 'weekly', 'monthly', 'none'
  recurring_end_date TIMESTAMP,
  participants UUID[], -- Array de user_ids
  is_completed BOOLEAN DEFAULT false,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_calendar_event_date ON calendar_events(event_date);
CREATE INDEX IF NOT EXISTS idx_calendar_participants ON calendar_events USING GIN(participants);

-- ============================================
// STUDY_SESSIONS (sessões de estudo ativas)
-- ============================================
CREATE TABLE IF NOT EXISTS study_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  resource_id UUID REFERENCES resources(id) ON DELETE SET NULL,
  start_time TIMESTAMP DEFAULT NOW(),
  end_time TIMESTAMP,
  duration_minutes INTEGER,
  notes TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sessions_user ON study_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_start ON study_sessions(start_time DESC);

-- ============================================
// QUIZ_RESULTS (testes/testes de conhecimento)
-- ============================================
CREATE TABLE IF NOT EXISTS quiz_results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  resource_id UUID NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  score DECIMAL(5,2), -- percentage
  answers JSONB, -- { question_id: selected_option }
  passed BOOLEAN DEFAULT false,
  attempts INTEGER DEFAULT 1,
  completed_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_quiz_user ON quiz_results(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_resource ON quiz_results(resource_id);

-- ============================================
// TRIGGER: atualizar updated_at automaticamente
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Aplicar trigger em todas as tabelas com updated_at
DO $$
DECLARE
  r RECORD;
BEGIN
  FOR r IN
    SELECT tablename FROM pg_tables
    WHERE schemaname = 'public'
      AND tablename IN ('users', 'categories', 'resources', 'user_progress', 'badges', 'discussions', 'comments', 'calendar_events', 'study_sessions', 'quiz_results')
  LOOP
    EXECUTE format('
      CREATE TRIGGER update_%I_updated_at
      BEFORE UPDATE ON %I
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column()
    ', r.tablename, r.tablename);
  END LOOP;
END $$;

-- ============================================
// FUNÇÃO: calcular nível baseado em XP
-- ============================================
CREATE OR REPLACE FUNCTION calculate_level(xp INTEGER)
RETURNS INTEGER AS $$
BEGIN
  IF xp < 100 THEN
    RETURN 1;
  ELSIF xp < 500 THEN
    RETURN 2;
  ELSIF xp < 2000 THEN
    RETURN 3;
  ELSIF xp < 5000 THEN
    RETURN 4;
  ELSIF xp < 10000 THEN
    RETURN 5;
  ELSIF xp < 20000 THEN
    RETURN 6;
  ELSIF xp < 50000 THEN
    RETURN 7;
  ELSIF xp < 100000 THEN
    RETURN 8;
  ELSIF xp < 250000 THEN
    RETURN 9;
  ELSE
    RETURN 10;
  END IF;
END;
$$ LANGUAGE plpgsql;

-- ============================================
// INSERIR USUÁRIO PADRÃO (admin)
-- ============================================
INSERT INTO users (id, username, full_name, role, xp) VALUES
  ('550e8400-e29b-41d4-a716-446655440000', 'admin', 'Administrador', 'admin', 9999)
ON CONFLICT (id) DO NOTHING;

-- ============================================
// COMMIT
-- ============================================
COMMIT;

-- Exibir resumo
SELECT
  'Schema criado com sucesso!' as message,
  COUNT(*) as total_tables
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN ('users', 'categories', 'resources', 'user_progress', 'badges', 'user_badges', 'discussions', 'comments', 'calendar_events', 'study_sessions', 'quiz_results');
