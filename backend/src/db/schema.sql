CREATE TABLE IF NOT EXISTS items (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('lost', 'found')),
  category TEXT NOT NULL CHECK (category IN ('id', 'phone', 'document', 'wallet', 'other')),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  area TEXT NOT NULL,
  event_date TEXT NOT NULL,
  contact_info TEXT NOT NULL,
  secret_question TEXT,
  secret_answer_hash TEXT,
  manage_token_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'resolved')),
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS claims (
  id TEXT PRIMARY KEY,
  item_id TEXT NOT NULL,
  claimant_identifier TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  is_verified INTEGER NOT NULL DEFAULT 0,
  last_attempt_at TEXT NOT NULL,
  FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE,
  UNIQUE (item_id, claimant_identifier)
);

CREATE TABLE IF NOT EXISTS found_reports (
  id TEXT PRIMARY KEY,
  item_id TEXT NOT NULL,
  finder_contact TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_items_status_created_at
  ON items (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_items_type_category
  ON items (type, category);

CREATE INDEX IF NOT EXISTS idx_found_reports_item_id
  ON found_reports (item_id);
