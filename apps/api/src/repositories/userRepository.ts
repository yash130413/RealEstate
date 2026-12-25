import { pool } from '../db';
import type { UserRole } from '@krato/shared';
import type { AuthUser, User } from '../models/user';

const mapAuth = (row: {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password_hash: string;
}): AuthUser => ({
  id: row.id,
  name: row.name,
  email: row.email,
  role: row.role,
  passwordHash: row.password_hash,
});

export const userRepository = {
  async findByEmail(email: string): Promise<AuthUser | null> {
    const result = await pool.query(
      'SELECT id, name, email, password_hash, role FROM users WHERE email = $1',
      [email]
    );
    return result.rows[0] ? mapAuth(result.rows[0]) : null;
  },

  async findById(id: string): Promise<User | null> {
    const result = await pool.query('SELECT id, name, email, role FROM users WHERE id = $1', [id]);
    return result.rows[0] ?? null;
  },

  async emailExists(email: string): Promise<boolean> {
    const result = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    return result.rows.length > 0;
  },

  async create(user: User & { passwordHash: string }): Promise<void> {
    await pool.query(
      'INSERT INTO users (id, name, email, password_hash, role) VALUES ($1, $2, $3, $4, $5)',
      [user.id, user.name, user.email, user.passwordHash, user.role]
    );
  },
};
