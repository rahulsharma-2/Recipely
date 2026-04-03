import type { Context } from 'hono';
import { getAuth } from '@hono/clerk-auth';

export async function upload(c: Context) {
  const auth = getAuth(c);
  if (!auth?.userId) return c.json({ error: 'Unauthorized' }, 401);
  return c.json({ message: 'Upload placeholder' }, 201);
}
