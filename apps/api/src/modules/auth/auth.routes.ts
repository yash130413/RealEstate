import type { Route } from '../../lib/http';
import { login, me, signup } from './auth.controller';

export const authRoutes: Route[] = [
  { method: 'POST', path: '/api/auth/signup', auth: false, handler: signup },
  { method: 'POST', path: '/api/auth/login', auth: false, handler: login },
  { method: 'GET', path: '/api/auth/me', auth: true, handler: me },
];
