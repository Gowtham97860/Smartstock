-- Products
CREATE TABLE products (
  id SERIAL PRIMARY KEY, 
  name VARCHAR, price DECIMAL, stock INTEGER,
  category VARCHAR, image_url TEXT,
  is_flash_sale BOOLEAN DEFAULT false
);

-- Smart Locks (ONLY low stock <10)
CREATE TABLE cart_locks (
  id SERIAL PRIMARY KEY, 
  phone VARCHAR, product_id INTEGER, qty INTEGER,
  lock_expires TIMESTAMPTZ, status VARCHAR DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Orders & Payments
CREATE TABLE orders (
  id SERIAL PRIMARY KEY, phone VARCHAR, 
  items TEXT, total DECIMAL, status VARCHAR,
  razorpay_order_id VARCHAR, created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Admin Audit
CREATE TABLE inventory_audit (
  id SERIAL PRIMARY KEY, admin_phone VARCHAR,
  product_id INTEGER, qty_change INTEGER, 
  action VARCHAR, timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- Stock Subscriptions
CREATE TABLE stock_subscribers (
  id SERIAL PRIMARY KEY,
  product_id INTEGER,
  phone VARCHAR
);

-- Notifications
CREATE TABLE notifications (
  id SERIAL PRIMARY KEY,
  phone VARCHAR,
  message VARCHAR,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Users & Roles
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    phone VARCHAR UNIQUE NOT NULL,
    name VARCHAR,
    email VARCHAR,
    role VARCHAR DEFAULT 'USER' NOT NULL
);

-- Seed Admin
INSERT INTO users (phone, role, name) VALUES ('9786060994', 'ADMIN', 'Admin') 
ON CONFLICT (phone) DO UPDATE SET role = 'ADMIN', name = EXCLUDED.name;
-- Settings (Global Configuration)
CREATE TABLE settings (
    key VARCHAR PRIMARY KEY,
    value TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed Initial Flash Sale End Time (e.g., 5 hours from now)
INSERT INTO settings (key, value) VALUES ('flash_sale_end', (NOW() + interval '5 hours')::text)
ON CONFLICT (key) DO NOTHING;
