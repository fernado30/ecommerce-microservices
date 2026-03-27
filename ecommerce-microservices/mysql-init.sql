CREATE DATABASE IF NOT EXISTS ecommerce;
USE ecommerce;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(80) UNIQUE NOT NULL,
  email VARCHAR(120) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'customer'
);

CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  category_id INT,
  is_on_sale BOOLEAN DEFAULT 0,
  discount_percentage INT DEFAULT 0,
  description TEXT DEFAULT NULL,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS carts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pendiente'
);

-- Migraciones para instalaciones existentes
ALTER TABLE orders ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'pendiente';
ALTER TABLE products ADD COLUMN IF NOT EXISTS description TEXT DEFAULT NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(20) DEFAULT 'customer';

-- Usuario administrador por defecto (solo si no existe)
INSERT INTO users (username, email, password, role)
VALUES ('admin', 'admin@shoptech.com', 'admin', 'admin')
ON DUPLICATE KEY UPDATE role = 'admin';

CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO categories (name) VALUES ('Electronics') ON DUPLICATE KEY UPDATE name = name;
INSERT INTO products (name, price, category_id, is_on_sale, discount_percentage) VALUES ('Laptop', 1000.00, 1, 1, 20) ON DUPLICATE KEY UPDATE name = name;
INSERT INTO products (name, price, category_id, is_on_sale, discount_percentage) VALUES ('Mouse', 25.00, 1, 0, 0) ON DUPLICATE KEY UPDATE name = name;
INSERT INTO products (name, price, category_id, is_on_sale, discount_percentage) VALUES ('Keyboard', 75.00, 1, 1, 15) ON DUPLICATE KEY UPDATE name = name;
