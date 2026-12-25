import crypto from 'node:crypto';
import type { UserRole } from '@krato/shared';
import { pool } from '../db';
import { signJwt } from '../lib/jwt';
import { hashPassword, verifyPassword } from '../lib/password';
import { readJsonBody, sendJson, type Route } from '../lib/http';

const ROLES: UserRole[] = ['builder', 'broker', 'investor'];

const isRole = (value: string | undefined): value is UserRole =>
  !!value && ROLES.includes(value as UserRole);

export const authRoutes: Route[] = [
  {
    method: 'POST',
    path: '/api/auth/signup',
    auth: false,
    handler: async ({ req, res }) => {
      const { email, password, role } = await readJsonBody<{
        email?: string;
        password?: string;
        role?: string;
      }>(req);

      const cleanEmail = (email || '').trim().toLowerCase();
      if (!cleanEmail || !password || !isRole(role)) {
        sendJson(res, 400, { error: 'Valid email, password, and role are required.' });
        return;
      }
      if (password.length < 8) {
        sendJson(res, 400, { error: 'Password must be at least 8 characters.' });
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

      await pool.query(
        'INSERT INTO users (id, name, email, password_hash, role) VALUES ($1, $2, $3, $4, $5)',
        [id, name, cleanEmail, passwordHash, role]
      );

      const token = signJwt({ sub: id, email: cleanEmail, role });
      sendJson(res, 201, {
        user: { id, name, email: cleanEmail, role },
        token,
      });
    },
  },
  {
    method: 'POST',
    path: '/api/auth/login',
    auth: false,
    handler: async ({ req, res }) => {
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

      const row = result.rows[0] as {
        id: string;
        name: string;
        email: string;
        password_hash: string;
        role: UserRole;
      };

      if (!verifyPassword(password, row.password_hash)) {
        sendJson(res, 401, { error: 'Invalid email or password.' });
        return;
      }

      if (role && !isRole(role)) {
        sendJson(res, 400, { error: 'Role must be builder, broker, or investor.' });
        return;
      }

      if (role && role !== row.role) {
        sendJson(res, 403, {
          error: `This account is registered as a ${row.role}. Sign in with that role.`,
        });
        return;
      }

      const token = signJwt({ sub: row.id, email: row.email, role: row.role });
      sendJson(res, 200, {
        user: { id: row.id, name: row.name, email: row.email, role: row.role },
        token,
      });
    },
  },
  {
    method: 'GET',
    path: '/api/auth/me',
    auth: true,
    handler: async ({ res, auth }) => {
      const result = await pool.query(
        'SELECT id, name, email, role FROM users WHERE id = $1',
        [auth!.sub]
      );
      if (result.rows.length === 0) {
        sendJson(res, 401, { error: 'User not found.' });
        return;
      }
      sendJson(res, 200, { user: result.rows[0] });
    },
  },
];
