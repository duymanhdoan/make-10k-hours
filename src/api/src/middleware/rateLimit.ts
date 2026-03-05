import type { Context, Next } from 'hono';

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateLimitEntry>();

// Clean up expired entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of store) {
    if (entry.resetAt <= now) {
      store.delete(key);
    }
  }
}, 5 * 60 * 1000);

interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
}

function getClientIp(c: Context): string {
  return (
    c.req.header('x-forwarded-for')?.split(',')[0]?.trim() ||
    c.req.header('x-real-ip') ||
    'unknown'
  );
}

function checkRateLimit(key: string, config: RateLimitConfig): { allowed: boolean; retryAfter: number } {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || entry.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + config.windowMs });
    return { allowed: true, retryAfter: 0 };
  }

  if (entry.count >= config.maxRequests) {
    const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
    return { allowed: false, retryAfter };
  }

  entry.count += 1;
  return { allowed: true, retryAfter: 0 };
}

// General rate limit: 100 req/min
const GENERAL_LIMIT: RateLimitConfig = { maxRequests: 100, windowMs: 60 * 1000 };

// Auth login rate limit: 10 req/min
const AUTH_LOGIN_LIMIT: RateLimitConfig = { maxRequests: 10, windowMs: 60 * 1000 };

export async function rateLimitMiddleware(c: Context, next: Next) {
  const ip = getClientIp(c);
  const path = new URL(c.req.url).pathname;

  // Stricter limit for login endpoint
  if (path === '/api/auth/login' && c.req.method === 'POST') {
    const loginKey = `login:${ip}`;
    const loginResult = checkRateLimit(loginKey, AUTH_LOGIN_LIMIT);

    if (!loginResult.allowed) {
      c.header('Retry-After', String(loginResult.retryAfter));
      return c.json(
        { error: 'Too many login attempts. Please try again later.', status: 429 },
        429,
      );
    }
  }

  // General rate limit
  const generalKey = `general:${ip}`;
  const generalResult = checkRateLimit(generalKey, GENERAL_LIMIT);

  if (!generalResult.allowed) {
    c.header('Retry-After', String(generalResult.retryAfter));
    return c.json(
      { error: 'Too many requests. Please try again later.', status: 429 },
      429,
    );
  }

  return next();
}
