import http from 'node:http';
import { pool } from './db';
import { matchPath, sendJson, type Route } from './lib/http';
import { authenticate, authorize } from './middleware/auth';
import { handleError } from './middleware/errorHandler';
import { authRoutes } from './modules/auth/auth.routes';
import { brokerRoutes } from './modules/broker/broker.routes';
import { builderRoutes } from './modules/builder/builder.routes';
import { investorRoutes } from './modules/investor/investor.routes';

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
  ...builderRoutes,
  ...brokerRoutes,
  ...investorRoutes,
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
      auth = authenticate(req);
      if (Array.isArray(route.auth)) authorize(auth, route.auth);
    }

    await route.handler({ req, res, url, params, auth });
  } catch (err) {
    handleError(res, err);
  }
});

server.listen(PORT, () => {
  console.log(`Krato Postgres API listening on http://localhost:${PORT}`);
});
