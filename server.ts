import 'dotenv/config';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@libsql/client';
import cors from 'cors';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const db = createClient({
  url: process.env.TURSO_DATABASE_URL || 'file:database.db',
  authToken: process.env.TURSO_AUTH_TOKEN,
});

async function initDatabase() {
  await db.executeMultiple(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      price REAL NOT NULL,
      category TEXT NOT NULL,
      stock INTEGER NOT NULL,
      img TEXT,
      last_modified DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY,
      customer TEXT NOT NULL,
      items_count INTEGER NOT NULL,
      total_amount REAL NOT NULL,
      status TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL,
      password TEXT NOT NULL,
      email TEXT NOT NULL,
      role TEXT NOT NULL,
      status TEXT NOT NULL,
      last_login DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const productCount = await db.execute('SELECT count(*) as count FROM products');
  if (productCount.rows[0].count === 0) {
    const products = [
      ['PRD-001', 'Signature Arabica Bean', 145000, 'COFFEE', 45, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYpHc9cy3RwEtQE2t1EEPWkPzWkmF64gjbbgWQtlyChcO6p5og0jwIH5q2eZlR8C5NKCTO7ntZ7D10z7Nk6Y1SduyuYrc6Obbn1GE-SQhMDfVbgq-qwd0oqznjF4ZC0u1c_jPwIhBCypfm3EfOJ7bn6MCTWvfbwBP7aVxiiM8idTLpXn_HJ7Neii7kTvdbrT7_WuBCDJGSzQ1a-5UNVyiLzMYITqytSCQXjZBycAjBos-OVf3qMkaX2WSdjNZ33M0cCmB2w992I54'],
      ['PRD-002', 'Copper Drip Kettle', 850000, 'EQUIPMENT', 12, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBuAkmCEl10c4uNZeQjMvbUwzJp-E5Yqmkh83uVcUQogCWuOQYmt1XOjhL_zmTiuc-7X9WJ6RR-WxGQ-_3EOtJeJwcrXgprWf-an4c0e3AYgMXYmHDq53ziZFLk0LGLjOwP8GtqxgxBYRmcHBr0cL-lqkJEwKB2tlJy577zCkoMwPyUjtUCcaEdoogOXWHEg4QZOZYPRzO6q8603pUlu5p_IGNZN4CvNZS1gUvYYiER6Kg8p5D8zdWx3l8lzj3SRYMTM_4fJH6EJk'],
      ['PRD-003', 'Cold Brew Infuser', 420000, 'EQUIPMENT', 8, 'https://images.unsplash.com/photo-1544787210-2827443cb39b?auto=format&fit=crop&q=80&w=300'],
      ['PRD-004', 'Ceramic Mug Set', 225000, 'LIFESTYLE', 24, 'https://images.unsplash.com/photo-1514228742587-6b1558fbed20?auto=format&fit=crop&q=80&w=300']
    ];
    for (const p of products) {
      await db.execute('INSERT INTO products (id, name, price, category, stock, img) VALUES (?, ?, ?, ?, ?, ?)', p);
    }
  }

  const userCount = await db.execute('SELECT count(*) as count FROM users');
  if (userCount.rows[0].count === 0) {
    const users = [
      ['USR-001', 'admin', 'admin123', 'alex@retailpro.com', 'ADMIN', 'ACTIVE'],
      ['USR-002', 'sarah', 'manager123', 'sarah@retailpro.com', 'MANAGER', 'ACTIVE'],
      ['USR-003', 'john', 'cashier123', 'john@retailpro.com', 'CASHIER', 'ACTIVE'],
    ];
    for (const u of users) {
      await db.execute('INSERT INTO users (id, username, password, email, role, status) VALUES (?, ?, ?, ?, ?, ?)', u);
    }
  }
}

async function startServer() {
  await initDatabase();

  const app = express();
  const PORT = Number(process.env.PORT) || 3001;

  app.use(cors());
  app.use(express.json());

  // API Routes
  app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    const result = await db.execute('SELECT * FROM users WHERE username = ? AND password = ?', [username, password]);
    const user = result.rows[0] as any;

    if (user) {
      await db.execute('UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?', [user.id]);
      res.json({ success: true, user: { id: user.id, username: user.username, role: user.role } });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  });

  app.get('/api/products', async (_req, res) => {
    const result = await db.execute('SELECT * FROM products');
    res.json(result.rows);
  });

  app.post('/api/products', async (req, res) => {
    const { name, price, category, stock, img } = req.body;
    const id = `PRD-${Math.floor(1000 + Math.random() * 9000)}`;
    await db.execute(
      'INSERT INTO products (id, name, price, category, stock, img) VALUES (?, ?, ?, ?, ?, ?)',
      [id, name, price, category, stock, img || 'https://images.unsplash.com/photo-1544787210-2827443cb39b?auto=format&fit=crop&q=80&w=300']
    );
    res.json({ id, status: 'success' });
  });

  app.patch('/api/products/:id', async (req, res) => {
    const { id } = req.params;
    const { stock } = req.body;
    await db.execute('UPDATE products SET stock = ?, last_modified = CURRENT_TIMESTAMP WHERE id = ?', [stock, id]);
    res.json({ status: 'success' });
  });

  app.delete('/api/products/:id', async (req, res) => {
    const { id } = req.params;
    await db.execute('DELETE FROM products WHERE id = ?', [id]);
    res.json({ status: 'success' });
  });

  app.get('/api/transactions', async (_req, res) => {
    const result = await db.execute('SELECT * FROM transactions ORDER BY created_at DESC LIMIT 50');
    res.json(result.rows);
  });

  app.get('/api/users', async (_req, res) => {
    const result = await db.execute('SELECT * FROM users');
    res.json(result.rows);
  });

  app.post('/api/users', async (req, res) => {
    const { username, email, role, status } = req.body;
    const id = `USR-${Math.floor(1000 + Math.random() * 9000)}`;
    await db.execute(
      'INSERT INTO users (id, username, email, role, status) VALUES (?, ?, ?, ?, ?)',
      [id, username, email, role, status]
    );
    res.json({ id, status: 'success' });
  });

  app.post('/api/transactions', async (req, res) => {
    const { customer, items_count, total_amount, status } = req.body;
    const id = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    await db.execute(
      'INSERT INTO transactions (id, customer, items_count, total_amount, status) VALUES (?, ?, ?, ?, ?)',
      [id, customer, items_count, total_amount, status]
    );
    res.json({ id, status: 'success' });
  });

  // Vite middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
