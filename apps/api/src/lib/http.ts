import type { IncomingMessage, ServerResponse } from 'node:http';
import type { UserRole } from '@krato/shared';

export interface AuthContext {
  sub: string;
  email: string;
  role: UserRole;
}

export interface RouteContext {
  req: IncomingMessage;
  res: ServerResponse;
  url: URL;
  params: Record<string, string>;
  auth: AuthContext | null;
}

export type RouteHandler = (ctx: RouteContext) => Promise<void>;

export interface Route {
  method: 'GET' | 'POST' | 'PATCH' | 'OPTIONS';
  path: string;
  /** `false` is public. `true` requires any valid token. A role list requires one of those roles. */
  auth: false | true | UserRole[];
  handler: RouteHandler;
}

export const sendJson = (res: ServerResponse, status: number, payload: unknown) => {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PATCH,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  });
  res.end(status === 204 ? undefined : JSON.stringify(payload));
};

export const readJsonBody = <T,>(req: IncomingMessage): Promise<T> =>
  new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve((raw ? JSON.parse(raw) : {}) as T);
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });

export const matchPath = (pattern: string, pathname: string): Record<string, string> | null => {
  const expected = pattern.split('/').filter(Boolean);
  const actual = pathname.split('/').filter(Boolean);
  if (expected.length !== actual.length) return null;

  const params: Record<string, string> = {};
  for (let i = 0; i < expected.length; i += 1) {
    const part = expected[i];
    if (part.startsWith(':')) {
      params[part.slice(1)] = decodeURIComponent(actual[i]);
    } else if (part !== actual[i]) {
      return null;
    }
  }
  return params;
};
