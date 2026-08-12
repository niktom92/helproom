-- Таблица психологов
CREATE TABLE IF NOT EXISTS psychologists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  login TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  subscription_type TEXT NOT NULL DEFAULT 'none',
  subscription_end_date TIMESTAMP,
  sessions_used INT NOT NULL DEFAULT 0,
  max_sessions INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

-- Индекс для быстрого поиска по логину
CREATE INDEX IF NOT EXISTS idx_psychologists_login ON psychologists (login);
