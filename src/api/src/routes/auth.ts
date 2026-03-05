import { Hono } from 'hono';
import bcrypt from 'bcryptjs';
import { db } from '../db';
import { users } from '../db/schema';
import { eq } from 'drizzle-orm';
import { signToken, verifyToken } from '../lib/jwt';
import { registerSchema, loginSchema } from '../validators/auth';

const app = new Hono();

// POST /api/auth/register
app.post('/register', async (c) => {
  const body = await c.req.json();
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0].message, status: 400 }, 400);
  }

  const { email, password, displayName } = parsed.data;

  // Check if user already exists
  const [existing] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email.toLowerCase()));

  if (existing) {
    return c.json({ error: 'Email already registered', status: 409 }, 409);
  }

  // Hash password with 10 rounds
  const passwordHash = await bcrypt.hash(password, 10);

  const [user] = await db
    .insert(users)
    .values({
      email: email.toLowerCase(),
      passwordHash,
      displayName,
    })
    .returning({
      id: users.id,
      email: users.email,
      displayName: users.displayName,
      timezone: users.timezone,
      createdAt: users.createdAt,
    });

  const token = signToken({ userId: user.id, email: user.email });

  return c.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      timezone: user.timezone,
      createdAt: user.createdAt,
    },
  }, 201);
});

// POST /api/auth/login
app.post('/login', async (c) => {
  const body = await c.req.json();
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0].message, status: 400 }, 400);
  }

  const { email, password } = parsed.data;

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, email.toLowerCase()));

  if (!user) {
    return c.json({ error: 'Invalid email or password', status: 401 }, 401);
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return c.json({ error: 'Invalid email or password', status: 401 }, 401);
  }

  const token = signToken({ userId: user.id, email: user.email });

  return c.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      timezone: user.timezone,
      createdAt: user.createdAt,
    },
  });
});

// GET /api/auth/me
app.get('/me', async (c) => {
  const userId = c.get('userId' as never) as string;

  if (!userId) {
    return c.json({ error: 'Unauthorized', status: 401 }, 401);
  }

  const [user] = await db
    .select({
      id: users.id,
      email: users.email,
      displayName: users.displayName,
      timezone: users.timezone,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt,
    })
    .from(users)
    .where(eq(users.id, userId));

  if (!user) {
    return c.json({ error: 'User not found', status: 404 }, 404);
  }

  return c.json(user);
});

// POST /api/auth/refresh
app.post('/refresh', async (c) => {
  const authHeader = c.req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.json({ error: 'No token provided', status: 401 }, 401);
  }

  const token = authHeader.slice(7);

  try {
    const decoded = verifyToken(token);

    // Verify user still exists
    const [user] = await db
      .select({
        id: users.id,
        email: users.email,
        displayName: users.displayName,
        timezone: users.timezone,
        createdAt: users.createdAt,
      })
      .from(users)
      .where(eq(users.id, decoded.userId));

    if (!user) {
      return c.json({ error: 'User not found', status: 404 }, 404);
    }

    const newToken = signToken({ userId: user.id, email: user.email });

    return c.json({
      token: newToken,
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        timezone: user.timezone,
        createdAt: user.createdAt,
      },
    });
  } catch {
    return c.json({ error: 'Invalid or expired token', status: 401 }, 401);
  }
});

export default app;
