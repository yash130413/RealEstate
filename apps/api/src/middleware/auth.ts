import type { IncomingMessage } from 'node:http';
import type { UserRole } from '@krato/shared';
import { forbidden, unauthorized } from '../errors/HttpError';
import { verifyJwt } from '../lib/jwt';
import type { AuthContext } from '../lib/http';

/** Reads and verifies the Bearer token. Throws 401 when the request is unauthenticated. */
export const authenticate = (req: IncomingMessage): AuthContext => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    throw unauthorized('Missing or invalid Authorization header.');
  }

  const token = authHeader.slice('Bearer '.length).trim();
  const payload = verifyJwt(token);
  if (!payload) {
    throw unauthorized('Invalid or expired token.');
  }

  return { sub: payload.sub, email: payload.email, role: payload.role };
};

/** Throws 403 when the authenticated user is outside the allowed roles. */
export const authorize = (auth: AuthContext, roles: UserRole[]) => {
  if (!roles.includes(auth.role)) {
    throw forbidden(`This action requires one of: ${roles.join(', ')}.`);
  }
};
