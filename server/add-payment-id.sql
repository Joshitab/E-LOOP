-- Add payment_id column to orders table
ALTER TABLE orders ADD COLUMN payment_id VARCHAR(255) NULL AFTER payment_method;
