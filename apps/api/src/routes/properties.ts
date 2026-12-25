import crypto from 'node:crypto';
import { pool } from '../db';
import { readJsonBody, sendJson, type Route } from '../lib/http';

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

export const propertyRoutes: Route[] = [
  {
    method: 'GET',
    path: '/api/properties',
    auth: false,
    handler: async ({ res }) => {
      const result = await pool.query('SELECT * FROM properties ORDER BY created_at DESC');
      sendJson(res, 200, { properties: result.rows.map(mapPropertyRow) });
    },
  },
  {
    method: 'POST',
    path: '/api/properties',
    auth: ['builder'],
    handler: async ({ req, res, auth }) => {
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
      const type =
        body.type && ['apartment', 'villa', 'commercial', 'plot'].includes(body.type)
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
          auth!.sub,
          auth!.email.split('@')[0],
          JSON.stringify(['Verified Listing', 'Security', 'Parking']),
          roi,
          expectedReturns,
        ]
      );

      sendJson(res, 201, { property: mapPropertyRow(inserted.rows[0]) });
    },
  },
];
