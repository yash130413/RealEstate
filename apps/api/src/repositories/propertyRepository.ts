import crypto from 'node:crypto';
import { pool } from '../db';
import {
  toProperty,
  type CreatePropertyInput,
  type PropertyRow,
} from '../models/property';
import type { Property } from '@krato/shared';

const PROPERTY_TYPES: Property['type'][] = ['apartment', 'villa', 'commercial', 'plot'];

export const propertyRepository = {
  async listAll(): Promise<Property[]> {
    const result = await pool.query<PropertyRow>(
      'SELECT * FROM properties ORDER BY created_at DESC'
    );
    return result.rows.map(toProperty);
  },

  async listWithReturns(): Promise<Property[]> {
    const result = await pool.query<PropertyRow>(
      'SELECT * FROM properties WHERE roi IS NOT NULL ORDER BY roi DESC, created_at DESC'
    );
    return result.rows.map(toProperty);
  },

  async create(input: CreatePropertyInput): Promise<Property> {
    const id = crypto.randomUUID();
    const type = input.type && PROPERTY_TYPES.includes(input.type) ? input.type : 'apartment';
    const roi = 8.2;
    const expectedReturns = Math.round(input.price * (roi / 100));
    const image = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800';

    const result = await pool.query<PropertyRow>(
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
        input.title,
        input.description || 'Verified listing added via Krato Builder workspace.',
        type,
        input.price,
        input.area,
        input.city,
        input.address || input.city,
        JSON.stringify([image]),
        input.builderId,
        input.builderName,
        JSON.stringify(['Verified Listing', 'Security', 'Parking']),
        roi,
        expectedReturns,
      ]
    );

    return toProperty(result.rows[0]);
  },
};
