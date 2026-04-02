import type { Context } from 'hono';
import { getAuth } from '@hono/clerk-auth';
import * as postService from '../services/post.service';
import * as userService from '../services/user.service';
import { createPostSchema, updatePostSchema } from '../validators/post.validator';

export async function getPosts(c: Context) {
  return c.json({ message: 'Posts list placeholder' });
}

export async function getPostById(c: Context) {
  const id = c.req.param('id') ?? '';
  const post = await postService.getPostById(id);
  if (!post) return c.json({ error: 'Post not found' }, 404);
  return c.json(post);
}

export async function createPost(c: Context) {
  const auth = getAuth(c);
  if (!auth?.userId) return c.json({ error: 'Unauthorized' }, 401);

  const body = await c.req.json();
  const parsed = createPostSchema.safeParse(body);
  if (!parsed.success) return c.json({ error: parsed.error.flatten() }, 400);

  const user = await userService.getUserByClerkId(auth.userId);
  if (!user) return c.json({ error: 'User not found' }, 404);
  const post = await postService.createPost(user.id, parsed.data);
  return c.json(post, 201);
}

export async function updatePost(c: Context) {
  const auth = getAuth(c);
  if (!auth?.userId) return c.json({ error: 'Unauthorized' }, 401);

  const id = c.req.param('id') ?? '';
  const body = await c.req.json();
  const parsed = updatePostSchema.safeParse(body);
  if (!parsed.success) return c.json({ error: parsed.error.flatten() }, 400);

  const post = await postService.updatePost(id, parsed.data);
  if (!post) return c.json({ error: 'Post not found' }, 404);
  return c.json(post);
}

export async function deletePost(c: Context) {
  const auth = getAuth(c);
  if (!auth?.userId) return c.json({ error: 'Unauthorized' }, 401);

  const id = c.req.param('id') ?? '';
  const post = await postService.deletePost(id);
  if (!post) return c.json({ error: 'Post not found' }, 404);
  return c.json({ success: true });
}
