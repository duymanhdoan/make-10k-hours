import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { authMiddleware } from './middleware/auth';
import { rateLimitMiddleware } from './middleware/rateLimit';
import { securityHeadersMiddleware } from './middleware/securityHeaders';
import authRoutes from './routes/auth';
import projectRoutes from './routes/projects';
import taskRoutes from './routes/tasks';
import sessionRoutes from './routes/sessions';

const app = new Hono();

// Global middleware (order matters)
app.use('/*', cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
}));

app.use('/*', securityHeadersMiddleware);
app.use('/*', rateLimitMiddleware);
app.use('/*', authMiddleware);

// Health check (public, skipped by auth middleware)
app.get('/api/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.route('/api/auth', authRoutes);
app.route('/api/projects', projectRoutes);
app.route('/api/tasks', taskRoutes);
app.route('/api/sessions', sessionRoutes);

// Global error handler
app.onError((err, c) => {
  console.error(`[API Error] ${err.message}`, err.stack);

  // Handle JSON parse errors
  if (err instanceof SyntaxError) {
    return c.json({ error: 'Invalid JSON in request body', status: 400 }, 400);
  }

  return c.json({ error: 'Internal server error', status: 500 }, 500);
});

// 404 handler
app.notFound((c) => {
  return c.json({ error: 'Not found', status: 404 }, 404);
});

const port = parseInt(process.env.PORT || '3001');
console.log(`API server running on port ${port}`);

export default {
  port,
  fetch: app.fetch,
};
