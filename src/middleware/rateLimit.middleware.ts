import type { Context, Next } from 'hono';

/**
 * Placeholder rate limit middleware.
 * Replace with Redis-backed rate limiting when ready.
 */
export function rateLimitMiddleware() {
  return async (c: Context, next: Next): Promise<Response | void> => {
    await next();
  };
}
