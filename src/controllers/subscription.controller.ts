import type { Context } from 'hono';
import { getAuth } from '@hono/clerk-auth';

export async function getSubscriptions(c: Context) {
  const auth = getAuth(c);
  if (!auth?.userId) return c.json({ error: 'Unauthorized' }, 401);
  return c.json({ message: 'Subscriptions list placeholder' });
}

export async function createSubscription(c: Context) {
  const auth = getAuth(c);
  if (!auth?.userId) return c.json({ error: 'Unauthorized' }, 401);
  return c.json({ message: 'Create subscription placeholder' }, 201);
}

export async function cancelSubscription(c: Context) {
  const auth = getAuth(c);
  if (!auth?.userId) return c.json({ error: 'Unauthorized' }, 401);
  return c.json({ message: 'Cancel subscription placeholder' });
}
