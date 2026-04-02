import type { Context } from 'hono';
import { getAuth } from '@hono/clerk-auth';
import * as aiService from '../services/ai.service';

export async function generateCompletion(c: Context) {
  const auth = getAuth(c);
  if (!auth?.userId) return c.json({ error: 'Unauthorized' }, 401);

  const body = await c.req.json().catch(() => ({}));
  const prompt = body?.prompt;
  if (typeof prompt !== 'string') return c.json({ error: 'prompt is required' }, 400);

  const result = await aiService.generateCompletion(prompt);
  return c.json({ result });
}
