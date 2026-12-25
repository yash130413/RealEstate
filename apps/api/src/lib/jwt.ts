import crypto from 'node:crypto';
import type { UserRole } from '@krato/shared';

const DEV_FALLBACK_SECRET = 'krato-neon-jwt-secret-key';

const resolveSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET must be set to a string of at least 16 characters in production.');
  }
  console.warn('JWT_SECRET is missing or too short. Using the development fallback secret.');
  return DEV_FALLBACK_SECRET;
};

const JWT_SECRET = resolveSecret();
const JWT_TTL_SECONDS = 60 * 60 * 24 * 7;

export interface JwtPayload {
  sub: string;
  email: string;
  role: UserRole;
  exp: number;
}

const base64UrlEncode = (input: Buffer | string): string =>
  Buffer.from(input).toString('base64url');

const signJwt = (payload: Omit<JwtPayload, 'exp'>): string => {
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const fullPayload: JwtPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + JWT_TTL_SECONDS,
  };
  const body = base64UrlEncode(JSON.stringify(fullPayload));
  const signature = crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${signature}`;
};

const verifyJwt = (token: string): JwtPayload | null => {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, body, sig] = parts;

  try {
    const parsedHeader = JSON.parse(Buffer.from(header, 'base64url').toString('utf8')) as { alg?: string };
    if (parsedHeader.alg !== 'HS256') return null;
  } catch {
    return null;
  }

  const expected = crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${body}`).digest();
  const actual = Buffer.from(sig, 'base64url');
  if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as JwtPayload;
    if (!parsed.sub || !parsed.email || !parsed.role || !parsed.exp) return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    if (!['builder', 'broker', 'investor'].includes(parsed.role)) return null;
    return parsed;
  } catch {
    return null;
  }
};

export { signJwt, verifyJwt };
