import type { Context, Next } from 'hono';
import { getAuth } from '@hono/clerk-auth';
import type { AuthVariables } from '../types';

/**
 * Requires a valid Clerk JWT. Sets userId in c.var.
 * User ID is always extracted from Clerk, never from request body.
 */
export async function authMiddleware(c: Context, next: Next): Promise<Response | void> {
  const auth = getAuth(c);
  if (!auth?.userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  c.set('userId' as keyof AuthVariables, auth.userId);
  await next();
}
