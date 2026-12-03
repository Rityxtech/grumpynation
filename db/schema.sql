-- Grumpy Nation Atelier — PostgreSQL Schema (Neon / Vercel Postgres)
-- All monetary values are stored in integer Naira (NGN) to avoid floating-point rounding bugs.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users (LOWER(email));

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  sub_category TEXT NOT NULL,
  price_ngn INTEGER NOT NULL CHECK (price_ngn >= 0),
  original_price_ngn INTEGER,
  badge TEXT,
  colors_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  sizes_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  stock INTEGER NOT NULL DEFAULT 25 CHECK (stock >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code TEXT NOT NULL UNIQUE,
  tracking_code TEXT NOT NULL UNIQUE,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  destination TEXT NOT NULL,
  courier_id TEXT NOT NULL,
  courier_name TEXT NOT NULL,
  subtotal_ngn INTEGER NOT NULL CHECK (subtotal_ngn >= 0),
  delivery_fee_ngn INTEGER NOT NULL CHECK (delivery_fee_ngn >= 0),
  gift_wrap_ngn INTEGER NOT NULL DEFAULT 0 CHECK (gift_wrap_ngn >= 0),
  total_ngn INTEGER NOT NULL CHECK (total_ngn >= 0),
  currency TEXT NOT NULL DEFAULT 'NGN',
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  payment_reference TEXT UNIQUE,
  order_status TEXT NOT NULL DEFAULT 'Order Confirmed',
  current_step INTEGER NOT NULL DEFAULT 1 CHECK (current_step BETWEEN 1 AND 5),
  estimated_arrival TEXT NOT NULL DEFAULT 'Tomorrow by 2:00 PM',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders (user_id);
CREATE INDEX IF NOT EXISTS idx_orders_order_code ON orders (order_code);
CREATE INDEX IF NOT EXISTS idx_orders_tracking_code ON orders (tracking_code);

CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  color_name TEXT NOT NULL,
  size TEXT NOT NULL,
  unit_price_ngn INTEGER NOT NULL CHECK (unit_price_ngn >= 0),
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 20),
  line_total_ngn INTEGER NOT NULL CHECK (line_total_ngn >= 0)
);

CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items (order_id);

CREATE TABLE IF NOT EXISTS tracking_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  step_number INTEGER NOT NULL CHECK (step_number BETWEEN 1 AND 5),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  event_time TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tracking_events_order_id ON tracking_events (order_id);
