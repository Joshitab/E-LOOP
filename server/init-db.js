require('dotenv').config({ path: __dirname + '/.env' });
const mysql = require('mysql2/promise');

async function initDatabase() {
  let pool;
  try {
    pool = await mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'jaotsih@08',
      database: process.env.DB_NAME || 'eloop',
      waitForConnections: true,
      connectionLimit: 10,
    });
    console.log('Connected to MySQL database');

    // Create tables
    console.log('Creating tables...');

    // Users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT NOT NULL AUTO_INCREMENT,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(191) NOT NULL UNIQUE,
        password_hash VARCHAR(191) NOT NULL,
        recycling_points INT NOT NULL DEFAULT 0,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Orders table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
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
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Order items table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INT NOT NULL AUTO_INCREMENT,
        order_id INT NOT NULL,
        product_name VARCHAR(255) NOT NULL,
        product_price DECIMAL(10,2) NOT NULL,
        quantity INT NOT NULL,
        total_price DECIMAL(10,2) NOT NULL,
        PRIMARY KEY (id),
        INDEX idx_order_id (order_id),
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Device listings table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS device_listings (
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
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Service requests table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS service_requests (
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
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Store locations table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS store_locations (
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
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    console.log('All tables created successfully');

    // Check if store locations already exist
    const [existingStores] = await pool.query('SELECT COUNT(*) as count FROM store_locations');
    
    if (existingStores[0].count === 0) {
      console.log('Populating store locations...');
      
      const sampleStores = [
        {
          name: 'E-LOOP Hitech City',
          address: 'Plot No. 1, Hitech City Main Road, Madhapur, Hyderabad, Telangana 500081',
          phone: '+91 40 1234 5678',
          hours: 'Mon-Sat: 9AM-8PM, Sun: 10AM-6PM',
          services: JSON.stringify(['Repair', 'Refurbish', 'Recycle']),
          latitude: 17.4454,
          longitude: 78.3497,
          city: 'Hyderabad',
          state: 'Telangana',
          pincode: '500081'
        },
        {
          name: 'E-LOOP Banjara Hills',
          address: 'Road No. 12, Banjara Hills, Hyderabad, Telangana 500034',
          phone: '+91 40 2345 6789',
          hours: 'Mon-Sat: 9AM-8PM, Sun: 10AM-6PM',
          services: JSON.stringify(['Repair', 'Refurbish', 'Recycle']),
          latitude: 17.4126,
          longitude: 78.4452,
          city: 'Hyderabad',
          state: 'Telangana',
          pincode: '500034'
        },
        {
          name: 'E-LOOP Secunderabad',
          address: 'MG Road, Secunderabad, Hyderabad, Telangana 500003',
          phone: '+91 40 3456 7890',
          hours: 'Mon-Sat: 9AM-8PM, Sun: 10AM-6PM',
          services: JSON.stringify(['Repair', 'Refurbish', 'Recycle']),
          latitude: 17.4399,
          longitude: 78.4983,
          city: 'Hyderabad',
          state: 'Telangana',
          pincode: '500003'
        },
        {
          name: 'E-LOOP Gachibowli',
          address: 'DLF Cyber City, Gachibowli, Hyderabad, Telangana 500032',
          phone: '+91 40 4567 8901',
          hours: 'Mon-Sat: 9AM-8PM, Sun: 10AM-6PM',
          services: JSON.stringify(['Repair', 'Refurbish', 'Recycle']),
          latitude: 17.4454,
          longitude: 78.3497,
          city: 'Hyderabad',
          state: 'Telangana',
          pincode: '500032'
        },
        {
          name: 'E-LOOP Jubilee Hills',
          address: 'Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
          phone: '+91 40 5678 9012',
          hours: 'Mon-Sat: 9AM-8PM, Sun: 10AM-6PM',
          services: JSON.stringify(['Repair', 'Refurbish', 'Recycle']),
          latitude: 17.4333,
          longitude: 78.4167,
          city: 'Hyderabad',
          state: 'Telangana',
          pincode: '500033'
        }
      ];

      for (const store of sampleStores) {
        await pool.query(
          'INSERT INTO store_locations (name, address, phone, hours, services, latitude, longitude, city, state, pincode) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [store.name, store.address, store.phone, store.hours, store.services, store.latitude, store.longitude, store.city, store.state, store.pincode]
        );
      }

      console.log('Store locations populated successfully');
    } else {
      console.log('Store locations already exist, skipping population');
    }

    console.log('Database initialization completed successfully');
  } catch (error) {
    console.error('Database initialization failed:', error);
    process.exit(1);
  } finally {
    if (pool) {
      await pool.end();
    }
  }
}

initDatabase();
