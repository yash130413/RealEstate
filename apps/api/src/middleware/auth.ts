import type { IncomingMessage, ServerResponse } from 'node:http';
import type { UserRole } from '@krato/shared';
import { verifyJwt } from '../lib/jwt';
import { sendJson, type AuthContext } from '../lib/http';

/** Reads and verifies the Bearer token. Sends 401 and returns null when the request is unauthenticated. */
export const authenticate = (req: IncomingMessage, res: ServerResponse): AuthContext | null => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    sendJson(res, 401, { error: 'Missing or invalid Authorization header.' });
    return null;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  const payload = verifyJwt(token);
  if (!payload) {
    sendJson(res, 401, { error: 'Invalid or expired token.' });
    return null;
  }

  return { sub: payload.sub, email: payload.email, role: payload.role };
};

/** Sends 403 when the authenticated user is outside the allowed roles. */
export const authorize = (
  auth: AuthContext,
  res: ServerResponse,
  roles: UserRole[]
): boolean => {
  if (roles.includes(auth.role)) return true;
  sendJson(res, 403, { error: `This action requires one of: ${roles.join(', ')}.` });
  return false;
};
