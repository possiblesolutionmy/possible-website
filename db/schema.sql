-- POSSIBLE SOLUTIONS SDN BHD - Cloudflare D1 Schema
-- Note: The backend API also runs this automatically on first boot,
-- so you don't have to execute it manually unless you want to.

CREATE TABLE IF NOT EXISTS admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  model TEXT NOT NULL,
  brand TEXT DEFAULT 'POSsible',
  category TEXT NOT NULL,
  featured INTEGER DEFAULT 0,
  is_active INTEGER DEFAULT 1,
  sort_order INTEGER DEFAULT 0,
  badge_color TEXT DEFAULT 'bg-emerald-600',
  name_en TEXT NOT NULL,
  name_zh TEXT DEFAULT '',
  name_ms TEXT DEFAULT '',
  badge_en TEXT DEFAULT '',
  badge_zh TEXT DEFAULT '',
  badge_ms TEXT DEFAULT '',
  desc_en TEXT DEFAULT '',
  desc_zh TEXT DEFAULT '',
  desc_ms TEXT DEFAULT '',
  images_json TEXT DEFAULT '[]',
  specs_json TEXT DEFAULT '[]',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS partners (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL, -- 'merchant' or 'partner'
  is_active INTEGER DEFAULT 1,
  sort_order INTEGER DEFAULT 0,
  logo_url TEXT NOT NULL,
  accent_color TEXT DEFAULT 'emerald',
  name_en TEXT NOT NULL,
  name_zh TEXT DEFAULT '',
  name_ms TEXT DEFAULT '',
  subtitle_en TEXT DEFAULT '',
  subtitle_zh TEXT DEFAULT '',
  subtitle_ms TEXT DEFAULT '',
  badge_en TEXT DEFAULT '',
  badge_zh TEXT DEFAULT '',
  badge_ms TEXT DEFAULT '',
  location_en TEXT DEFAULT '',
  location_zh TEXT DEFAULT '',
  location_ms TEXT DEFAULT '',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
