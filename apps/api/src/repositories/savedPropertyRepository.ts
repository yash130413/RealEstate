import { pool } from '../db';
import { toSavedProperty, type SavedProperty, type SavedPropertyRow } from '../models/savedProperty';

export const savedPropertyRepository = {
  async listByUser(userId: string): Promise<SavedProperty[]> {
    const result = await pool.query<SavedPropertyRow>(
      'SELECT property_id, saved_at FROM saved_properties WHERE user_id = $1 ORDER BY saved_at DESC',
      [userId]
    );
    return result.rows.map(toSavedProperty);
  },

  async toggle(userId: string, propertyId: string): Promise<boolean> {
    const existing = await pool.query(
      'SELECT 1 FROM saved_properties WHERE user_id = $1 AND property_id = $2',
      [userId, propertyId]
    );

    if (existing.rows.length > 0) {
      await pool.query('DELETE FROM saved_properties WHERE user_id = $1 AND property_id = $2', [
        userId,
        propertyId,
      ]);
      return false;
    }

    await pool.query(
      'INSERT INTO saved_properties (user_id, property_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
      [userId, propertyId]
    );
    return true;
  },
};
