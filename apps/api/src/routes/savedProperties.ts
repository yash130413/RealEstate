import { pool } from '../db';
import { readJsonBody, sendJson, type Route } from '../lib/http';

export const savedPropertyRoutes: Route[] = [
  {
    method: 'GET',
    path: '/api/saved-properties',
    auth: true,
    handler: async ({ res, auth }) => {
      const result = await pool.query(
        'SELECT property_id, saved_at FROM saved_properties WHERE user_id = $1 ORDER BY saved_at DESC',
        [auth!.sub]
      );
      sendJson(res, 200, {
        savedProperties: result.rows.map((r) => ({
          propertyId: r.property_id,
          savedAt: r.saved_at,
        })),
      });
    },
  },
  {
    method: 'POST',
    path: '/api/saved-properties/toggle',
    auth: true,
    handler: async ({ req, res, auth }) => {
      const { propertyId } = await readJsonBody<{ propertyId?: string }>(req);
      if (!propertyId) {
        sendJson(res, 400, { error: 'propertyId is required.' });
        return;
      }

      const existing = await pool.query(
        'SELECT 1 FROM saved_properties WHERE user_id = $1 AND property_id = $2',
        [auth!.sub, propertyId]
      );

      if (existing.rows.length > 0) {
        await pool.query('DELETE FROM saved_properties WHERE user_id = $1 AND property_id = $2', [
          auth!.sub,
          propertyId,
        ]);
        sendJson(res, 200, { saved: false });
        return;
      }

      await pool.query(
        'INSERT INTO saved_properties (user_id, property_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [auth!.sub, propertyId]
      );
      sendJson(res, 200, { saved: true });
    },
  },
];
