import http, { IncomingMessage, ServerResponse } from 'node:http';
import crypto from 'node:crypto';
import { pool } from './db';

const PORT = Number(process.env.API_PORT || 3001);
const JWT_SECRET = process.env.JWT_SECRET || 'krato-neon-jwt-secret-key';
const JWT_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

interface JwtPayload {
  sub: string;
  email: string;
  role: 'builder' | 'broker' | 'investor';
  exp: number;
}

const base64UrlEncode = (input: Buffer | string): string =>
  Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

const base64UrlDecode = (input: string): string => {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + '='.repeat(padLen), 'base64').toString('utf8');
};

const signJwt = (payload: Omit<JwtPayload, 'exp'>): string => {
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const fullPayload: JwtPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + JWT_TTL_SECONDS,
  };
  const body = base64UrlEncode(JSON.stringify(fullPayload));
  const signature = base64UrlEncode(
    crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${body}`).digest()
  );
  return `${header}.${body}.${signature}`;
};

const verifyJwt = (token: string): JwtPayload | null => {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, body, sig] = parts;
  const expectedSig = base64UrlEncode(
    crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${body}`).digest()
  );
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(base64UrlDecode(body)) as JwtPayload;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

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
    'Access-Control-Allow-Methods': 'GET,POST,PATCH,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  });
  res.end(JSON.stringify(payload));
};

const requireAuth = (req: IncomingMessage, res: ServerResponse): JwtPayload | null => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    sendJson(res, 401, { error: 'Missing or invalid Authorization header.' });
    return null;
  }
  const token = authHeader.slice(7).trim();
  const payload = verifyJwt(token);
  if (!payload) {
    sendJson(res, 401, { error: 'Invalid or expired token.' });
    return null;
  }
  return payload;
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
      const validRole = role as 'builder' | 'broker' | 'investor';

      await pool.query(
        'INSERT INTO users (id, name, email, password_hash, role) VALUES ($1, $2, $3, $4, $5)',
        [id, name, cleanEmail, passwordHash, validRole]
      );

      const token = signJwt({ sub: id, email: cleanEmail, role: validRole });
      sendJson(res, 201, {
        user: { id, name, email: cleanEmail, role: validRole },
        token,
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

      const effectiveRole = (
        role && ['builder', 'broker', 'investor'].includes(role) ? role : row.role
      ) as 'builder' | 'broker' | 'investor';

      if (effectiveRole !== row.role) {
        await pool.query('UPDATE users SET role = $1 WHERE id = $2', [effectiveRole, row.id]);
      }

      const token = signJwt({ sub: row.id, email: row.email, role: effectiveRole });
      sendJson(res, 200, {
        user: { id: row.id, name: row.name, email: row.email, role: effectiveRole },
        token,
      });
      return;
    }

    if (method === 'GET' && url.pathname === '/api/auth/me') {
      const auth = requireAuth(req, res);
      if (!auth) return;

      const result = await pool.query(
        'SELECT id, name, email, role FROM users WHERE id = $1',
        [auth.sub]
      );
      if (result.rows.length === 0) {
        sendJson(res, 401, { error: 'User not found.' });
        return;
      }
      sendJson(res, 200, { user: result.rows[0] });
      return;
    }

    if (method === 'GET' && url.pathname === '/api/properties') {
      const result = await pool.query('SELECT * FROM properties ORDER BY created_at DESC');
      sendJson(res, 200, { properties: result.rows.map(mapPropertyRow) });
      return;
    }

    if (method === 'POST' && url.pathname === '/api/properties') {
      const auth = requireAuth(req, res);
      if (!auth) return;

      const body = await readJsonBody<{
        title?: string;
        description?: string;
        type?: 'apartment' | 'villa' | 'commercial' | 'plot';
        price?: number;
        area?: number;
        city?: string;
        address?: string;
      }>(req);

      if (!body.title || !body.price || !body.area || !body.city) {
        sendJson(res, 400, { error: 'title, price, area, and city are required.' });
        return;
      }

      const id = crypto.randomUUID();
      const type = body.type && ['apartment', 'villa', 'commercial', 'plot'].includes(body.type)
        ? body.type
        : 'apartment';
      const defaultImage = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800';
      const roi = 8.2;
      const expectedReturns = Math.round(Number(body.price) * (roi / 100));

      const inserted = await pool.query(
        `
        INSERT INTO properties (
          id, title, description, type, status, price, area, city, address,
          images, builder_id, builder_name, features, roi, expected_returns
        ) VALUES (
          $1, $2, $3, $4, 'available', $5, $6, $7, $8,
          $9::jsonb, $10, $11, $12::jsonb, $13, $14
        ) RETURNING *;
        `,
        [
          id,
          body.title,
          body.description || 'Verified listing added via Krato Builder workspace.',
          type,
          Number(body.price),
          Number(body.area),
          body.city,
          body.address || body.city,
          JSON.stringify([defaultImage]),
          auth.sub,
          auth.email.split('@')[0],
          JSON.stringify(['Verified Listing', 'Security', 'Parking']),
          roi,
          expectedReturns,
        ]
      );

      sendJson(res, 201, { property: mapPropertyRow(inserted.rows[0]) });
      return;
    }

    if (method === 'GET' && url.pathname === '/api/leads') {
      const auth = requireAuth(req, res);
      if (!auth) return;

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

    if (method === 'PATCH' && url.pathname.startsWith('/api/leads/')) {
      const auth = requireAuth(req, res);
      if (!auth) return;

      const leadId = url.pathname.replace('/api/leads/', '').trim();
      const { status } = await readJsonBody<{ status?: string }>(req);
      if (!leadId || !status || !['new', 'contacted', 'qualified', 'closed'].includes(status)) {
        sendJson(res, 400, { error: 'Valid lead id and status are required.' });
        return;
      }

      const updated = await pool.query(
        'UPDATE leads SET status = $1 WHERE id = $2 RETURNING *',
        [status, leadId]
      );
      if (updated.rows.length === 0) {
        sendJson(res, 404, { error: 'Lead not found.' });
        return;
      }
      const r = updated.rows[0];
      sendJson(res, 200, {
        lead: {
          id: r.id,
          name: r.name,
          email: r.email,
          phone: r.phone,
          propertyId: r.property_id,
          propertyTitle: r.property_title,
          status: r.status,
          source: r.source,
          createdAt: r.created_at,
        },
      });
      return;
    }

    if (method === 'GET' && url.pathname === '/api/saved-properties') {
      const auth = requireAuth(req, res);
      if (!auth) return;

      const result = await pool.query(
        'SELECT property_id, saved_at FROM saved_properties WHERE user_id = $1 ORDER BY saved_at DESC',
        [auth.sub]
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
      const auth = requireAuth(req, res);
      if (!auth) return;

      const { propertyId } = await readJsonBody<{ propertyId?: string }>(req);
      if (!propertyId) {
        sendJson(res, 400, { error: 'propertyId is required.' });
        return;
      }

      const existing = await pool.query(
        'SELECT 1 FROM saved_properties WHERE user_id = $1 AND property_id = $2',
        [auth.sub, propertyId]
      );

      if (existing.rows.length > 0) {
        await pool.query('DELETE FROM saved_properties WHERE user_id = $1 AND property_id = $2', [
          auth.sub,
          propertyId,
        ]);
        sendJson(res, 200, { saved: false });
      } else {
        await pool.query(
          'INSERT INTO saved_properties (user_id, property_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
          [auth.sub, propertyId]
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
