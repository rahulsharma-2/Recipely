import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { secureHeaders } from 'hono/secure-headers';
import { clerkMiddleware } from '@hono/clerk-auth';

import {
  adminRoutes,
  aiRoutes,
  postRoutes,
  subscriptionRoutes,
  uploadRoutes,
  userRoutes
} from './routes';
import { rateLimitMiddleware } from './middleware/rateLimit.middleware';
import { errorMiddleware } from './middleware/error.middleware';
import { config } from './config';

const app = new Hono();

const clerkAuth = config.clerkSecretKey ? clerkMiddleware() : null;

if (!config.clerkSecretKey && config.nodeEnv === 'development') {
  console.warn(
    '[recipely-backend] CLERK_SECRET_KEY is not set — Clerk middleware is disabled. Set it in .env for auth.'
  );
}

app.use('*', async (c, next) => {
  if (c.req.path === '/health') {
    return c.json({
      ok: true,
      service: 'recipely-backend',
      timestamp: new Date().toISOString()
    });
  }
  await next();
});

app.use('*', secureHeaders());
app.use(
  '*',
  cors({
    origin: config.corsOrigin,
    allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization']
  })
);

app.use('*', async (c, next) => {
  if (!clerkAuth) {
    return next();
  }
  return clerkAuth(c, next);
});

app.use('*', rateLimitMiddleware());

app.route('/posts', postRoutes);
app.route('/users', userRoutes);
app.route('/subscriptions', subscriptionRoutes);
app.route('/ai', aiRoutes);
app.route('/upload', uploadRoutes);
app.route('/admin', adminRoutes);

app.onError(errorMiddleware);

export { app };
