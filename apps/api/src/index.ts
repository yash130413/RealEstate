import http from 'node:http';
import { pool } from './db';
import { matchPath, sendJson, type Route } from './lib/http';
import { authenticate, authorize } from './middleware/auth';
import { authRoutes } from './routes/auth';
import { leadRoutes } from './routes/leads';
import { propertyRoutes } from './routes/properties';
import { savedPropertyRoutes } from './routes/savedProperties';

const PORT = Number(process.env.API_PORT || 3001);

const routes: Route[] = [
  {
    method: 'GET',
    path: '/api/health',
    auth: false,
    handler: async ({ res }) => {
      const result = await pool.query('SELECT NOW() AS now, current_database() AS db');
      sendJson(res, 200, { ok: true, ...result.rows[0] });
    },
  },
  ...authRoutes,
  ...propertyRoutes,
  ...leadRoutes,
  ...savedPropertyRoutes,
];

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const method = (req.method || 'GET').toUpperCase();

  if (method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  const route = routes.find(
    (candidate) => candidate.method === method && matchPath(candidate.path, url.pathname)
  );

  if (!route) {
    sendJson(res, 404, { error: 'Not found' });
    return;
  }

  try {
    const params = matchPath(route.path, url.pathname) || {};
    let auth = null;

    if (route.auth) {
      auth = authenticate(req, res);
      if (!auth) return;
      if (Array.isArray(route.auth) && !authorize(auth, res, route.auth)) return;
    }

    await route.handler({ req, res, url, params, auth });
  } catch (err) {
    console.error('API error:', err);
    if (!res.headersSent) {
      sendJson(res, 500, { error: err instanceof Error ? err.message : 'Internal server error' });
    }
  }
});

server.listen(PORT, () => {
  console.log(`Krato Postgres API listening on http://localhost:${PORT}`);
});
