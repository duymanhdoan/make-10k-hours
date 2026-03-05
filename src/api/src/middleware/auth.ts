import type { Context, Next } from 'hono';
import { verifyToken } from '../lib/jwt';

// Routes that don't require authentication
const PUBLIC_ROUTES = [
  '/api/health',
  '/api/auth/register',
  '/api/auth/login',
];

export async function authMiddleware(c: Context, next: Next) {
  const path = new URL(c.req.url).pathname;

  // Skip auth for public routes
  if (PUBLIC_ROUTES.some((route) => path === route)) {
    return next();
  }

  const authHeader = c.req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.json({ error: 'Unauthorized: No token provided', status: 401 }, 401);
  }

  const token = authHeader.slice(7);

  try {
    const decoded = verifyToken(token);
    c.set('userId' as never, decoded.userId as never);
    return next();
  } catch {
    return c.json({ error: 'Unauthorized: Invalid or expired token', status: 401 }, 401);
  }
}
