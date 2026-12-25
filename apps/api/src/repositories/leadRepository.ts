import { pool } from '../db';
import { toLead, type Lead, type LeadRow, type LeadStatus } from '../models/lead';

export const leadRepository = {
  async listAll(): Promise<Lead[]> {
    const result = await pool.query<LeadRow>('SELECT * FROM leads ORDER BY created_at DESC');
    return result.rows.map(toLead);
  },

  async updateStatus(id: string, status: LeadStatus): Promise<Lead | null> {
    const result = await pool.query<LeadRow>(
      'UPDATE leads SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );
    return result.rows[0] ? toLead(result.rows[0]) : null;
  },
};
