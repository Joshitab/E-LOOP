require('dotenv').config({ path: __dirname + '/.env' });
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mysql = require('mysql2/promise');
const Razorpay = require('razorpay');

const app = express();
app.use(express.json());
app.use(cors({ origin: (process.env.CORS_ORIGIN || 'http://localhost:3000').split(','), credentials: false }));

const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: 'rzp_test_R8LQZNG0fPy1cy',
  key_secret: 'your_razorpay_secret_key_here', // You'll need to add this to your .env file
});

let pool;
(async () => {
  try {
    pool = await mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'eloop',
      waitForConnections: true,
      connectionLimit: 10,
    });
    console.log('Connected to MySQL database');
  } catch (error) {
    console.error('Failed to connect to MySQL:', error.message);
    process.exit(1);
  }
})();

async function findUserByEmail(email) {
  const [rows] = await pool.query('SELECT id, name, email, password_hash AS passwordHash, recycling_points AS recyclingPoints FROM users WHERE email = ?', [email]);
  return rows[0] || null;
}

async function findUserById(id) {
  const [rows] = await pool.query('SELECT id, name, email, recycling_points AS recyclingPoints FROM users WHERE id = ?', [id]);
  return rows[0] || null;
}

function signToken(user) {
  return jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
}

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.sub;
    next();
  } catch (e) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const existing = await findUserByEmail(email);
    if (existing) return res.status(409).json({ message: 'Email already in use' });
    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password_hash, recycling_points) VALUES (?, ?, ?, 0)',
      [name, email, passwordHash]
    );
    const user = { id: result.insertId, name, email, recyclingPoints: 0 };
    const token = signToken(user);
    return res.status(201).json({ token, user });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Missing fields' });
    const user = await findUserByEmail(email);
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = signToken(user);
    return res.json({ token, user: { id: user.id, name: user.name, email: user.email, recyclingPoints: user.recyclingPoints } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/auth/me', authMiddleware, async (req, res) => {
  try {
    const user = await findUserById(req.userId);
    if (!user) return res.status(404).json({ message: 'Not found' });
    return res.json({ user });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Orders API
app.post('/api/orders', async (req, res) => {
  try {
    console.log('Received order request:', req.body);
    
    const { customerInfo, items, total, orderDate, status, userId, paymentId } = req.body;
    
    if (!customerInfo || !items || !total) {
      console.log('Missing required fields:', { customerInfo: !!customerInfo, items: !!items, total: !!total });
      return res.status(400).json({ message: 'Missing required fields' });
    }

    console.log('Attempting to insert order with data:', {
      userId,
      total,
      status,
      orderDate,
      customerInfo: {
        firstName: customerInfo.firstName,
        lastName: customerInfo.lastName,
        mobile: customerInfo.mobile,
        email: customerInfo.email,
        address: customerInfo.address,
        city: customerInfo.city,
        state: customerInfo.state,
        pincode: customerInfo.pincode,
        paymentMethod: customerInfo.paymentMethod
      },
      paymentId
    });

    // Insert order (without payment_id for now)
    const [orderResult] = await pool.query(
      'INSERT INTO orders (user_id, total_amount, status, order_date, customer_first_name, customer_last_name, customer_mobile, customer_email, customer_address, customer_city, customer_state, customer_pincode, payment_method) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        userId,
        total,
        status,
        orderDate,
        customerInfo.firstName,
        customerInfo.lastName,
        customerInfo.mobile,
        customerInfo.email,
        customerInfo.address,
        customerInfo.city,
        customerInfo.state,
        customerInfo.pincode,
        customerInfo.paymentMethod
      ]
    );

    console.log('Order inserted successfully, ID:', orderResult.insertId);

    const orderId = orderResult.insertId;

    // Insert order items
    for (const item of items) {
      console.log('Inserting order item:', item);
      await pool.query(
        'INSERT INTO order_items (order_id, product_name, product_price, quantity, total_price) VALUES (?, ?, ?, ?, ?)',
        [orderId, item.name, item.price, item.quantity, item.price * item.quantity]
      );
    }

    console.log('Order items inserted successfully');

    return res.status(201).json({ 
      message: 'Order created successfully',
      orderId,
      total
    });
  } catch (err) {
    console.error('Error creating order:', err);
    return res.status(500).json({ 
      message: 'Server error', 
      error: err.message,
      details: err.sqlMessage || 'Database error'
    });
  }
});

app.get('/api/orders/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    if (!userId) {
      return res.status(400).json({ message: 'User ID is required' });
    }

    // Get orders for the user
    const [orders] = await pool.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY order_date DESC',
      [userId]
    );

    // Get order items for each order
    for (const order of orders) {
      const [items] = await pool.query(
        'SELECT * FROM order_items WHERE order_id = ?',
        [order.id]
      );
      order.items = items;
    }

    return res.json(orders);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Order tracking endpoint
app.get('/api/orders/track/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    
    if (!orderId) {
      return res.status(400).json({ message: 'Order ID is required' });
    }

    // Get order details
    const [orders] = await pool.query(
      'SELECT * FROM orders WHERE id = ?',
      [orderId]
    );

    if (orders.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const order = orders[0];

    // Get order items
    const [items] = await pool.query(
      'SELECT * FROM order_items WHERE order_id = ?',
      [orderId]
    );

    order.items = items;

    return res.json(order);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});



// Device Listings API (Sell Device)
app.post('/api/device-listings', async (req, res) => {
  try {
    const { deviceType, brand, model, condition, originalPrice, askingPrice, description, contactInfo, location, images, userId } = req.body;
    
    if (!deviceType || !brand || !model || !condition || !originalPrice || !askingPrice || !description || !contactInfo || !location) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const [result] = await pool.query(
      'INSERT INTO sell_device_listings (user_id, device_type, brand, model, condition_status, original_price, asking_price, description, contact_info, location, images) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [userId, deviceType, brand, model, condition, originalPrice, askingPrice, description, contactInfo, location, JSON.stringify(images || [])]
    );

    return res.status(201).json({ 
      message: 'Device listing created successfully',
      listingId: result.insertId
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/device-listings', async (req, res) => {
  try {
    const { deviceType, location, status = 'approved' } = req.query;
    let query = 'SELECT * FROM sell_device_listings WHERE status = ?';
    let params = [status];

    if (deviceType) {
      query += ' AND device_type = ?';
      params.push(deviceType);
    }

    if (location) {
      query += ' AND location LIKE ?';
      params.push(`%${location}%`);
    }

    query += ' ORDER BY created_at DESC';

    const [listings] = await pool.query(query, params);
    return res.json({ listings });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Service Requests API (Refurbish, Repair, Recycle)
app.post('/api/service-requests', async (req, res) => {
  try {
    const { serviceType, deviceType, brand, model, condition, issues, pickupDate, pickupTime, address, specialInstructions, itemDetails, userId } = req.body;
    
    if (!serviceType) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    if (serviceType === 'refurbish') {
      if (!deviceType || !brand || !model || !pickupDate || !pickupTime || !address) {
        return res.status(400).json({ message: 'Missing required fields for refurbish' });
      }
      const [result] = await pool.query(
        'INSERT INTO refurbish_requests (user_id, device_type, brand, model, condition_description, issues, pickup_date, pickup_time, address) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [userId, deviceType, brand, model, condition || null, issues || null, pickupDate, pickupTime, address]
      );
      return res.status(201).json({ message: 'Refurbish request created', requestId: result.insertId });
    }

    if (serviceType === 'repair') {
      // For shops mode, device fields may be blank; itemDetails is array of items
      const serviceMode = Array.isArray(itemDetails) && itemDetails.length > 0 ? 'shops' : 'home';
      const totalItems = serviceMode === 'shops' ? itemDetails.reduce((sum, item) => sum + (item.quantity || 0), 0) : 1;

      const [result] = await pool.query(
        'INSERT INTO repair_requests (user_id, service_mode, device_type, brand, model, repair_type, issue_description, pickup_date, pickup_time, preferred_store, address, item_details, total_items) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          userId,
          serviceMode,
          deviceType || null,
          brand || null,
          model || null,
          null,
          issues || null,
          pickupDate || null,
          pickupTime || null,
          serviceMode === 'home' ? null : address || null,
          serviceMode === 'home' ? address || null : null,
          JSON.stringify(itemDetails || {}),
          totalItems,
        ]
      );
      return res.status(201).json({ message: 'Repair request created', requestId: result.insertId });
    }

    if (serviceType === 'recycle') {
      if (!pickupDate || !pickupTime || !address || !itemDetails) {
        return res.status(400).json({ message: 'Missing required fields for recycle' });
      }
      const [result] = await pool.query(
        'INSERT INTO recycle_requests (user_id, condition_description, item_counts, pickup_date, pickup_time, address, special_instructions) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [userId, condition || null, JSON.stringify(itemDetails), pickupDate, pickupTime, address, specialInstructions || null]
      );
      return res.status(201).json({ message: 'Recycle request created', requestId: result.insertId });
    }

    return res.status(400).json({ message: 'Invalid serviceType' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/service-requests/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const [requests] = await pool.query(
      `SELECT 'refurbish' AS type, id, created_at, status FROM refurbish_requests WHERE user_id = ?
       UNION ALL
       SELECT 'repair' AS type, id, created_at, status FROM repair_requests WHERE user_id = ?
       UNION ALL
       SELECT 'recycle' AS type, id, created_at, status FROM recycle_requests WHERE user_id = ?
       ORDER BY created_at DESC`,
      [userId, userId, userId]
    );
    return res.json({ requests });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Store Locations API
app.get('/api/store-locations', async (req, res) => {
  try {
    const { city, state, search } = req.query;
    let query = 'SELECT * FROM store_locations WHERE is_active = 1';
    let params = [];

    if (city) {
      query += ' AND city LIKE ?';
      params.push(`%${city}%`);
    }

    if (state) {
      query += ' AND state LIKE ?';
      params.push(`%${state}%`);
    }

    if (search) {
      query += ' AND (name LIKE ? OR address LIKE ? OR city LIKE ? OR state LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm, searchTerm);
    }

    query += ' ORDER BY name';

    const [stores] = await pool.query(query, params);
    return res.json({ stores });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Initialize store locations with sample data
app.post('/api/init-stores', async (req, res) => {
  try {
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

    return res.json({ message: 'Store locations initialized successfully' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Razorpay Payment Endpoints
app.post('/api/payment/create-order', async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt } = req.body;
    
    if (!amount || !receipt) {
      return res.status(400).json({ message: 'Amount and receipt are required' });
    }

    const options = {
      amount: amount * 100, // Razorpay expects amount in paise
      currency,
      receipt,
      payment_capture: 1,
    };

    const order = await razorpay.orders.create(options);
    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: 'Error creating payment order' });
  }
});

app.post('/api/payment/verify', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: 'Missing payment verification parameters' });
    }

    // Verify the payment signature
    const text = `${razorpay_order_id}|${razorpay_payment_id}`;
    const crypto = require('crypto');
    const signature = crypto
      .createHmac('sha256', 'your_razorpay_secret_key_here') // Use your actual secret key
      .update(text)
      .digest('hex');

    if (signature === razorpay_signature) {
      res.json({ 
        verified: true, 
        message: 'Payment verified successfully',
        paymentId: razorpay_payment_id,
        orderId: razorpay_order_id
      });
    } else {
      res.status(400).json({ verified: false, message: 'Invalid payment signature' });
    }
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({ message: 'Error verifying payment' });
  }
});

app.get('/health', (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Auth server listening on http://localhost:${PORT}`);
});


