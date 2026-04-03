import type { Context } from 'hono';
import { getAuth } from '@hono/clerk-auth';
import * as userService from '../services/user.service';
import { updateUserSchema } from '../validators/user.validator';

interface ClerkEmailAddress {
  emailAddress?: string;
}

interface ClerkUserLike {
  id: string;
  username?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  imageUrl?: string | null;
  primaryEmailAddress?: ClerkEmailAddress | null;
  emailAddresses?: ClerkEmailAddress[];
}

async function getClerkUser(c: Context, userId: string): Promise<ClerkUserLike | null> {
  const clerk = c.get('clerk');
  const user = await clerk.users.getUser(userId);
  return user as ClerkUserLike;
}

function getPrimaryEmail(user: ClerkUserLike): string | null {
  return (
    user.primaryEmailAddress?.emailAddress ??
    user.emailAddresses?.find((email) => typeof email.emailAddress === 'string')?.emailAddress ??
    null
  );
}

export async function getCurrentUser(c: Context) {
  const auth = getAuth(c);
  if (!auth?.userId) return c.json({ error: 'Unauthorized' }, 401);

  const clerkUser = await getClerkUser(c, auth.userId);
  const email = clerkUser ? getPrimaryEmail(clerkUser) : null;

  if (!clerkUser || !email) {
    return c.json({ error: 'Unable to load Clerk user profile' }, 400);
  }

  const user = await userService.ensureUserFromClerk({
    clerkId: clerkUser.id,
    email,
    username: clerkUser.username,
    firstName: clerkUser.firstName,
    lastName: clerkUser.lastName,
    imageUrl: clerkUser.imageUrl
  });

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

  const clerkUser = await getClerkUser(c, auth.userId);
  const email = clerkUser ? getPrimaryEmail(clerkUser) : null;
  if (!clerkUser || !email) {
    return c.json({ error: 'Unable to load Clerk user profile' }, 400);
  }

  const body = await c.req.json();
  const parsed = updateUserSchema.safeParse(body);
  if (!parsed.success) return c.json({ error: parsed.error.flatten() }, 400);

  const dbUser = await userService.ensureUserFromClerk({
    clerkId: clerkUser.id,
    email,
    username: clerkUser.username,
    firstName: clerkUser.firstName,
    lastName: clerkUser.lastName,
    imageUrl: clerkUser.imageUrl
  });

  const user = await userService.updateUser(dbUser.id, parsed.data);
  return c.json(user);
}
