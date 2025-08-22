CREATE DATABASE IF NOT EXISTS `eloop` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `eloop`;

-- Users table
CREATE TABLE users (
  id INT NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(191) NOT NULL UNIQUE,
  password_hash VARCHAR(191) NOT NULL,
  recycling_points INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Orders table
CREATE TABLE orders (
  id INT NOT NULL AUTO_INCREMENT,
  user_id INT,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'pending',
  order_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  customer_first_name VARCHAR(100) NOT NULL,
  customer_last_name VARCHAR(100) NOT NULL,
  customer_mobile VARCHAR(20) NOT NULL,
  customer_email VARCHAR(191) NOT NULL,
  customer_address TEXT NOT NULL,
  customer_city VARCHAR(100) NOT NULL,
  customer_state VARCHAR(100) NOT NULL,
  customer_pincode VARCHAR(10) NOT NULL,
  payment_method VARCHAR(50) NOT NULL,
  PRIMARY KEY (id),
  INDEX idx_user_id (user_id),
  INDEX idx_status (status),
  INDEX idx_order_date (order_date),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Order items table
CREATE TABLE order_items (
  id INT NOT NULL AUTO_INCREMENT,
  order_id INT NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  product_price DECIMAL(10,2) NOT NULL,
  quantity INT NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (id),
  INDEX idx_order_id (order_id),
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Device listings table (legacy generic)
CREATE TABLE device_listings (
  id INT NOT NULL AUTO_INCREMENT,
  user_id INT,
  device_type VARCHAR(50) NOT NULL,
  brand VARCHAR(100) NOT NULL,
  model VARCHAR(100) NOT NULL,
  condition_status VARCHAR(50) NOT NULL,
  original_price DECIMAL(10,2) NOT NULL,
  asking_price DECIMAL(10,2) NOT NULL,
  description TEXT NOT NULL,
  contact_info VARCHAR(191) NOT NULL,
  location VARCHAR(255) NOT NULL,
  images JSON,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_user_id (user_id),
  INDEX idx_device_type (device_type),
  INDEX idx_status (status),
  INDEX idx_location (location),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Service requests table (legacy generic)
CREATE TABLE service_requests (
  id INT NOT NULL AUTO_INCREMENT,
  user_id INT,
  service_type ENUM('refurbish', 'repair', 'recycle') NOT NULL,
  device_type VARCHAR(50),
  brand VARCHAR(100),
  model VARCHAR(100),
  condition_description TEXT,
  issues TEXT,
  pickup_date DATE,
  pickup_time TIME,
  address TEXT NOT NULL,
  special_instructions TEXT,
  item_details JSON,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_user_id (user_id),
  INDEX idx_service_type (service_type),
  INDEX idx_status (status),
  INDEX idx_pickup_date (pickup_date),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Store locations table
CREATE TABLE store_locations (
  id INT NOT NULL AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  address TEXT NOT NULL,
  phone VARCHAR(20) NOT NULL,
  hours VARCHAR(100) NOT NULL,
  services JSON NOT NULL,
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  city VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  pincode VARCHAR(10) NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_city (city),
  INDEX idx_state (state),
  INDEX idx_is_active (is_active),
  INDEX idx_location (latitude, longitude)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- NEW: Separate tables per flow

-- Sell Device listings (preferred table)
CREATE TABLE sell_device_listings (
  id INT NOT NULL AUTO_INCREMENT,
  user_id INT,
  device_type VARCHAR(50) NOT NULL,
  brand VARCHAR(100) NOT NULL,
  model VARCHAR(100) NOT NULL,
  condition_status VARCHAR(50) NOT NULL,
  original_price DECIMAL(10,2) NOT NULL,
  asking_price DECIMAL(10,2) NOT NULL,
  description TEXT NOT NULL,
  contact_info VARCHAR(191) NOT NULL,
  location VARCHAR(255) NOT NULL,
  images JSON,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_user_id (user_id),
  INDEX idx_device_type (device_type),
  INDEX idx_status (status),
  INDEX idx_location (location),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Refurbish requests
CREATE TABLE refurbish_requests (
  id INT NOT NULL AUTO_INCREMENT,
  user_id INT,
  device_type VARCHAR(50) NOT NULL,
  brand VARCHAR(100) NOT NULL,
  model VARCHAR(100) NOT NULL,
  condition_description TEXT,
  issues TEXT,
  pickup_date DATE NOT NULL,
  pickup_time TIME NOT NULL,
  address TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_user_id (user_id),
  INDEX idx_pickup_date (pickup_date),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Repair requests
CREATE TABLE repair_requests (
  id INT NOT NULL AUTO_INCREMENT,
  user_id INT,
  service_mode ENUM('shops','home') NOT NULL,
  device_type VARCHAR(50),
  brand VARCHAR(100),
  model VARCHAR(100),
  repair_type VARCHAR(100),
  issue_description TEXT,
  pickup_date DATE,
  pickup_time TIME,
  preferred_store VARCHAR(255),
  address TEXT,
  item_details JSON,
  total_items INT,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_user_id (user_id),
  INDEX idx_pickup_date (pickup_date),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Recycle requests
CREATE TABLE recycle_requests (
  id INT NOT NULL AUTO_INCREMENT,
  user_id INT,
  condition_description TEXT,
  item_counts JSON NOT NULL,
  pickup_date DATE NOT NULL,
  pickup_time TIME NOT NULL,
  address TEXT NOT NULL,
  special_instructions TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_user_id (user_id),
  INDEX idx_pickup_date (pickup_date),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


