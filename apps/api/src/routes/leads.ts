import { pool } from '../db';
import { readJsonBody, sendJson, type Route } from '../lib/http';

const mapLead = (r: Record<string, unknown>) => ({
  id: r.id,
  name: r.name,
  email: r.email,
  phone: r.phone,
  propertyId: r.property_id,
  propertyTitle: r.property_title,
  status: r.status,
  source: r.source,
  createdAt: r.created_at,
});

export const leadRoutes: Route[] = [
  {
    method: 'GET',
    path: '/api/leads',
    auth: ['builder'],
    handler: async ({ res }) => {
      const result = await pool.query('SELECT * FROM leads ORDER BY created_at DESC');
      sendJson(res, 200, { leads: result.rows.map(mapLead) });
    },
  },
  {
    method: 'PATCH',
    path: '/api/leads/:id',
    auth: ['builder'],
    handler: async ({ req, res, params }) => {
      const leadId = params.id;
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
      sendJson(res, 200, { lead: mapLead(updated.rows[0]) });
    },
  },
];
