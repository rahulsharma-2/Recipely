import type { Context } from 'hono';
import { getAuth } from '@hono/clerk-auth';
import * as userService from '../services/user.service';
import { updateUserSchema } from '../validators/user.validator';

export async function getCurrentUser(c: Context) {
  const auth = getAuth(c);
  if (!auth?.userId) return c.json({ error: 'Unauthorized' }, 401);

  const user = await userService.getUserByClerkId(auth.userId);
  if (!user) return c.json({ error: 'User not found' }, 404);
  return c.json(user);
}

export async function getUserByUsername(c: Context) {
  const username = c.req.param('username') ?? '';
  const user = await userService.getUserByUsername(username);
  if (!user) return c.json({ error: 'User not found' }, 404);
  return c.json(user);
}

export async function updateUser(c: Context) {
  const auth = getAuth(c);
  if (!auth?.userId) return c.json({ error: 'Unauthorized' }, 401);

  const body = await c.req.json();
  const parsed = updateUserSchema.safeParse(body);
  if (!parsed.success) return c.json({ error: parsed.error.flatten() }, 400);

  const dbUser = await userService.getUserByClerkId(auth.userId);
  if (!dbUser) return c.json({ error: 'User not found' }, 404);
  const user = await userService.updateUser(dbUser.id, parsed.data);
  return c.json(user);
}
