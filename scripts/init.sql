-- WareFlow Database Schema
-- This is a sample schema for demonstration purposes

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "plpgsql";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  role VARCHAR(50) NOT NULL DEFAULT 'user',
  permissions JSONB DEFAULT '[]',
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$')
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(50) UNIQUE NOT NULL,
  name_ar VARCHAR(255) NOT NULL,
  name_en VARCHAR(255) NOT NULL,
  description TEXT,
  parent_id UUID REFERENCES categories(id),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sku VARCHAR(100) UNIQUE NOT NULL,
  barcode VARCHAR(100) UNIQUE,
  name_ar VARCHAR(255) NOT NULL,
  name_en VARCHAR(255) NOT NULL,
  description TEXT,
  category_id UUID REFERENCES categories(id),
  cost_price DECIMAL(12, 3) NOT NULL,
  selling_price DECIMAL(12, 3) NOT NULL,
  tax_rate DECIMAL(5, 2) DEFAULT 0,
  min_stock INT DEFAULT 10,
  max_stock INT DEFAULT 100,
  expiry_date DATE,
  unit VARCHAR(50) DEFAULT 'piece',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Stock levels table
CREATE TABLE IF NOT EXISTS stock_levels (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id),
  store_id UUID,
  quantity_on_hand INT DEFAULT 0,
  quantity_reserved INT DEFAULT 0,
  quantity_available INT GENERATED ALWAYS AS (quantity_on_hand - quantity_reserved) STORED,
  last_count_date TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Stock movements table
CREATE TABLE IF NOT EXISTS stock_movements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id),
  store_id UUID,
  movement_type VARCHAR(50) NOT NULL,
  quantity INT NOT NULL,
  reference_type VARCHAR(50),
  reference_id UUID,
  notes TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Customers table
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(50) UNIQUE NOT NULL,
  name_ar VARCHAR(255) NOT NULL,
  name_en VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  tax_id VARCHAR(50),
  address_ar TEXT,
  address_en TEXT,
  credit_limit DECIMAL(12, 3) DEFAULT 0,
  credit_used DECIMAL(12, 3) DEFAULT 0,
  status VARCHAR(50) DEFAULT 'active',
  notes TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Invoices table
CREATE TABLE IF NOT EXISTS invoices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  invoice_number VARCHAR(50) UNIQUE NOT NULL,
  customer_id UUID REFERENCES customers(id),
  invoice_date DATE NOT NULL,
  due_date DATE,
  status VARCHAR(50) DEFAULT 'draft',
  payment_type VARCHAR(50),
  subtotal DECIMAL(12, 3) DEFAULT 0,
  discount DECIMAL(12, 3) DEFAULT 0,
  tax DECIMAL(12, 3) DEFAULT 0,
  total DECIMAL(12, 3) DEFAULT 0,
  paid_amount DECIMAL(12, 3) DEFAULT 0,
  balance DECIMAL(12, 3) DEFAULT 0,
  notes TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Invoice items table
CREATE TABLE IF NOT EXISTS invoice_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id),
  quantity INT NOT NULL,
  unit_price DECIMAL(12, 3) NOT NULL,
  discount DECIMAL(12, 3) DEFAULT 0,
  tax_rate DECIMAL(5, 2) DEFAULT 0,
  tax DECIMAL(12, 3) DEFAULT 0,
  line_total DECIMAL(12, 3) GENERATED ALWAYS AS (
    (quantity * unit_price - discount) * (1 + tax_rate / 100)
  ) STORED,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  payment_number VARCHAR(50) UNIQUE NOT NULL,
  customer_id UUID REFERENCES customers(id),
  invoice_id UUID REFERENCES invoices(id),
  amount DECIMAL(12, 3) NOT NULL,
  payment_method VARCHAR(50) NOT NULL,
  payment_date DATE NOT NULL,
  reference_number VARCHAR(100),
  status VARCHAR(50) DEFAULT 'recorded',
  notes TEXT,
  recorded_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- OCR scans table
CREATE TABLE IF NOT EXISTS ocr_scans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  image_url VARCHAR(500),
  extracted_data JSONB,
  confidence_score DECIMAL(5, 2),
  status VARCHAR(50) DEFAULT 'pending',
  import_invoice_id UUID REFERENCES invoices(id),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Audit logs table
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  entity_type VARCHAR(100),
  entity_id UUID,
  action VARCHAR(50),
  changes JSONB,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_sku ON products(sku);
CREATE INDEX idx_stock_levels_product ON stock_levels(product_id);
CREATE INDEX idx_stock_movements_product ON stock_movements(product_id);
CREATE INDEX idx_stock_movements_created ON stock_movements(created_at);
CREATE INDEX idx_customers_code ON customers(code);
CREATE INDEX idx_invoices_number ON invoices(invoice_number);
CREATE INDEX idx_invoices_customer ON invoices(customer_id);
CREATE INDEX idx_invoices_status ON invoices(status);
CREATE INDEX idx_invoices_created ON invoices(created_at);
CREATE INDEX idx_invoice_items_invoice ON invoice_items(invoice_id);
CREATE INDEX idx_invoice_items_product ON invoice_items(product_id);
CREATE INDEX idx_payments_customer ON payments(customer_id);
CREATE INDEX idx_payments_invoice ON payments(invoice_id);
CREATE INDEX idx_payments_date ON payments(payment_date);
CREATE INDEX idx_ocr_scans_created ON ocr_scans(created_at);
CREATE INDEX idx_ocr_scans_status ON ocr_scans(status);
CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at);

-- Create sample data
INSERT INTO users (email, password_hash, name, role, permissions) VALUES
  ('admin@wareflow.com', 'hashed_password_1', 'مدير النظام', 'admin', '["all"]'),
  ('cashier@wareflow.com', 'hashed_password_2', 'أمين الصندوق', 'cashier', '["sales.create","payments.record","reports.view"]'),
  ('storekeeper@wareflow.com', 'hashed_password_3', 'أمين المستودع', 'storekeeper', '["inventory.manage","stock.adjust","reports.inventory"]');

INSERT INTO categories (code, name_ar, name_en) VALUES
  ('CAT-001', 'حبوب ودقيق', 'Grains & Flour'),
  ('CAT-002', 'توابل', 'Spices'),
  ('CAT-003', 'مشروبات', 'Beverages'),
  ('CAT-004', 'ألبان', 'Dairy');

INSERT INTO products (sku, name_ar, name_en, category_id, cost_price, selling_price, tax_rate, min_stock, max_stock) VALUES
  ('PRD-001', 'سكر أبيض', 'White Sugar', (SELECT id FROM categories WHERE code = 'CAT-001'), 10, 15, 5, 10, 100),
  ('PRD-002', 'دقيق القمح', 'Wheat Flour', (SELECT id FROM categories WHERE code = 'CAT-001'), 8, 12, 5, 15, 150),
  ('PRD-003', 'ملح طعام', 'Table Salt', (SELECT id FROM categories WHERE code = 'CAT-002'), 3, 5, 0, 20, 200),
  ('PRD-004', 'شاي أسود', 'Black Tea', (SELECT id FROM categories WHERE code = 'CAT-003'), 20, 30, 5, 5, 50);

INSERT INTO customers (code, name_ar, name_en, email, phone, credit_limit, status) VALUES
  ('CUST-001', 'محمد أحمد', 'Mohammad Ahmed', 'mohammad@example.com', '0501234567', 5000, 'active'),
  ('CUST-002', 'فاطمة علي', 'Fatima Ali', 'fatima@example.com', '0502345678', 3000, 'active'),
  ('CUST-003', 'شركة النور', 'Al-Noor Company', 'info@alnoor.com', '0114567890', 10000, 'active');

-- Grant permissions
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO wareflow;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO wareflow;
GRANT USAGE ON SCHEMA public TO wareflow;
