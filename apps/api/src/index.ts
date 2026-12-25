import http, { IncomingMessage, ServerResponse } from 'node:http';
import crypto from 'node:crypto';
import { pool } from './db';

const PORT = Number(process.env.API_PORT || 3001);

const hashPassword = (password: string): string => {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
};

const verifyPassword = (password: string, stored: string): boolean => {
  const [salt, key] = stored.split(':');
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, 'hex');
  return derived.length === keyBuf.length && crypto.timingSafeEqual(derived, keyBuf);
};

const readJsonBody = <T,>(req: IncomingMessage): Promise<T> =>
  new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve((raw ? JSON.parse(raw) : {}) as T);
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });

const sendJson = (res: ServerResponse, status: number, payload: unknown) => {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
};

const mapPropertyRow = (row: Record<string, unknown>) => ({
  id: row.id,
  title: row.title,
  description: row.description,
  type: row.type,
  status: row.status,
  price: Number(row.price),
  area: Number(row.area),
  location: {
    city: row.city,
    address: row.address,
  },
  bedrooms: row.bedrooms !== null ? Number(row.bedrooms) : undefined,
  bathrooms: row.bathrooms !== null ? Number(row.bathrooms) : undefined,
  images: Array.isArray(row.images) ? row.images : [],
  builder: {
    id: row.builder_id,
    name: row.builder_name,
  },
  features: Array.isArray(row.features) ? row.features : [],
  roi: row.roi !== null ? Number(row.roi) : undefined,
  expectedReturns: row.expected_returns !== null ? Number(row.expected_returns) : undefined,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const method = req.method || 'GET';

  if (method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  try {
    if (method === 'GET' && url.pathname === '/api/health') {
      const result = await pool.query('SELECT NOW() AS now, current_database() AS db');
      sendJson(res, 200, { ok: true, ...result.rows[0] });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/auth/signup') {
      const { email, password, role } = await readJsonBody<{
        email?: string;
        password?: string;
        role?: string;
      }>(req);

      const cleanEmail = (email || '').trim().toLowerCase();
      if (!cleanEmail || !password || !role || !['builder', 'broker', 'investor'].includes(role)) {
        sendJson(res, 400, { error: 'Valid email, password, and role are required.' });
        return;
      }

      const existing = await pool.query('SELECT id FROM users WHERE email = $1', [cleanEmail]);
      if (existing.rows.length > 0) {
        sendJson(res, 409, { error: 'An account with this email already exists.' });
        return;
      }

      const id = crypto.randomUUID();
      const name = cleanEmail.split('@')[0];
      const passwordHash = hashPassword(password);

      await pool.query(
        'INSERT INTO users (id, name, email, password_hash, role) VALUES ($1, $2, $3, $4, $5)',
        [id, name, cleanEmail, passwordHash, role]
      );

      sendJson(res, 201, {
        user: { id, name, email: cleanEmail, role },
      });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/auth/login') {
      const { email, password, role } = await readJsonBody<{
        email?: string;
        password?: string;
        role?: string;
      }>(req);

      const cleanEmail = (email || '').trim().toLowerCase();
      if (!cleanEmail || !password) {
        sendJson(res, 400, { error: 'Email and password are required.' });
        return;
      }

      const result = await pool.query(
        'SELECT id, name, email, password_hash, role FROM users WHERE email = $1',
        [cleanEmail]
      );

      if (result.rows.length === 0) {
        sendJson(res, 401, { error: 'Invalid email or password.' });
        return;
      }

      const row = result.rows[0];
      if (!verifyPassword(password, row.password_hash)) {
        sendJson(res, 401, { error: 'Invalid email or password.' });
        return;
      }

      const effectiveRole =
        role && ['builder', 'broker', 'investor'].includes(role) ? role : row.role;

      if (effectiveRole !== row.role) {
        await pool.query('UPDATE users SET role = $1 WHERE id = $2', [effectiveRole, row.id]);
      }

      sendJson(res, 200, {
        user: { id: row.id, name: row.name, email: row.email, role: effectiveRole },
      });
      return;
    }

    if (method === 'GET' && url.pathname === '/api/properties') {
      const result = await pool.query('SELECT * FROM properties ORDER BY created_at DESC');
      sendJson(res, 200, { properties: result.rows.map(mapPropertyRow) });
      return;
    }

    if (method === 'GET' && url.pathname === '/api/leads') {
      const result = await pool.query('SELECT * FROM leads ORDER BY created_at DESC');
      const leads = result.rows.map((r) => ({
        id: r.id,
        name: r.name,
        email: r.email,
        phone: r.phone,
        propertyId: r.property_id,
        propertyTitle: r.property_title,
        status: r.status,
        source: r.source,
        createdAt: r.created_at,
      }));
      sendJson(res, 200, { leads });
      return;
    }

    if (method === 'GET' && url.pathname === '/api/saved-properties') {
      const userId = url.searchParams.get('userId');
      if (!userId) {
        sendJson(res, 200, { savedProperties: [] });
        return;
      }
      const result = await pool.query(
        'SELECT property_id, saved_at FROM saved_properties WHERE user_id = $1 ORDER BY saved_at DESC',
        [userId]
      );
      sendJson(res, 200, {
        savedProperties: result.rows.map((r) => ({
          propertyId: r.property_id,
          savedAt: r.saved_at,
        })),
      });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/saved-properties/toggle') {
      const { userId, propertyId } = await readJsonBody<{
        userId?: string;
        propertyId?: string;
      }>(req);

      if (!userId || !propertyId) {
        sendJson(res, 400, { error: 'userId and propertyId are required.' });
        return;
      }

      const existing = await pool.query(
        'SELECT 1 FROM saved_properties WHERE user_id = $1 AND property_id = $2',
        [userId, propertyId]
      );

      if (existing.rows.length > 0) {
        await pool.query('DELETE FROM saved_properties WHERE user_id = $1 AND property_id = $2', [
          userId,
          propertyId,
        ]);
        sendJson(res, 200, { saved: false });
      } else {
        await pool.query(
          'INSERT INTO saved_properties (user_id, property_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
          [userId, propertyId]
        );
        sendJson(res, 200, { saved: true });
      }
      return;
    }

    sendJson(res, 404, { error: 'Not found' });
  } catch (err) {
    console.error('API error:', err);
    sendJson(res, 500, { error: err instanceof Error ? err.message : 'Internal server error' });
  }
});

server.listen(PORT, () => {
  console.log(`Krato Postgres API listening on http://localhost:${PORT}`);
});
