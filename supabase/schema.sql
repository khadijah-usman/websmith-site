-- Run this in your Supabase project → SQL Editor

CREATE TABLE IF NOT EXISTS contacts (
    id           SERIAL PRIMARY KEY,
    name         TEXT NOT NULL,
    email        TEXT NOT NULL,
    project_type TEXT,
    budget       TEXT,
    message      TEXT,
    status       TEXT DEFAULT 'new',
    created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS kickoff_submissions (
    id               SERIAL PRIMARY KEY,
    site_type        TEXT,
    business_name    TEXT,
    business_desc    TEXT,
    has_website      TEXT,
    existing_url     TEXT,
    existing_improve TEXT,
    features         TEXT,
    feat_other       TEXT,
    vibe             TEXT,
    ref_url1         TEXT,
    ref_note1        TEXT,
    ref_url2         TEXT,
    ref_note2        TEXT,
    brand_notes      TEXT,
    content_ready    TEXT,
    deadline         TEXT,
    goal             TEXT,
    est_tier         TEXT,
    est_price        TEXT,
    status           TEXT DEFAULT 'new',
    created_at       TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS clients (
    id         SERIAL PRIMARY KEY,
    name       TEXT NOT NULL,
    email      TEXT,
    phone      TEXT,
    company    TEXT,
    site_type  TEXT,
    notes      TEXT,
    status     TEXT DEFAULT 'active',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS projects (
    id          SERIAL PRIMARY KEY,
    client_id   INTEGER REFERENCES clients(id) ON DELETE CASCADE,
    name        TEXT NOT NULL,
    type        TEXT,
    package     TEXT,
    price       NUMERIC,
    status      TEXT DEFAULT 'discovery',
    progress    INTEGER DEFAULT 0,
    start_date  DATE,
    deadline    DATE,
    notes       TEXT,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS payments (
    id          SERIAL PRIMARY KEY,
    client_id   INTEGER REFERENCES clients(id) ON DELETE CASCADE,
    project_id  INTEGER REFERENCES projects(id) ON DELETE SET NULL,
    description TEXT,
    amount      NUMERIC NOT NULL,
    type        TEXT,
    status      TEXT DEFAULT 'pending',
    due_date    DATE,
    paid_date   DATE,
    notes       TEXT,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_projects_client  ON projects(client_id);
CREATE INDEX IF NOT EXISTS idx_payments_client  ON payments(client_id);
CREATE INDEX IF NOT EXISTS idx_payments_project ON payments(project_id);
CREATE INDEX IF NOT EXISTS idx_contacts_status  ON contacts(status);
CREATE INDEX IF NOT EXISTS idx_kickoffs_status  ON kickoff_submissions(status);
