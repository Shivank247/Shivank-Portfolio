CREATE TABLE IF NOT EXISTS admin_sessions (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  token_hash TEXT NOT NULL UNIQUE,
  csrf_token TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS admin_sessions_active_idx ON admin_sessions (expires_at) WHERE revoked_at IS NULL;
CREATE INDEX IF NOT EXISTS projects_public_order_idx ON projects (sort_order, slug) WHERE published = true;
CREATE INDEX IF NOT EXISTS contact_messages_created_idx ON contact_messages (created_at DESC);
ALTER TABLE projects ADD CONSTRAINT projects_sort_order_range CHECK (sort_order BETWEEN 0 AND 10000);
