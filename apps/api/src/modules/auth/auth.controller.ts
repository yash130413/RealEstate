import { readJsonBody, sendJson, type RouteHandler } from '../../lib/http';
import { authService } from './auth.service';

export const signup: RouteHandler = async ({ req, res }) => {
  const body = await readJsonBody<{ email?: string; password?: string; role?: string }>(req);
  const session = await authService.signup(body);
  sendJson(res, 201, session);
};

export const login: RouteHandler = async ({ req, res }) => {
  const body = await readJsonBody<{ email?: string; password?: string; role?: string }>(req);
  const session = await authService.login(body);
  sendJson(res, 200, session);
};

export const me: RouteHandler = async ({ res, auth }) => {
  const user = await authService.currentUser(auth!.sub);
  sendJson(res, 200, { user });
};
