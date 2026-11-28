CREATE TABLE IF NOT EXISTS menu_items (
 id TEXT PRIMARY KEY,
 name TEXT NOT NULL,
 category TEXT NOT NULL,
 price INTEGER,
 price_label TEXT NOT NULL DEFAULT '',
 image TEXT NOT NULL,
 description TEXT NOT NULL DEFAULT '',
 variant_label TEXT NOT NULL DEFAULT '',
 variants TEXT NOT NULL DEFAULT '[]',
 is_active INTEGER NOT NULL DEFAULT 1,
 sort_order INTEGER NOT NULL DEFAULT 0,
 created_at TEXT NOT NULL,
 updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS menu_category_active ON menu_items(category,is_active,sort_order);
