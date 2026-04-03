import { openai } from '../lib/openai';

export async function generateCompletion(prompt: string): Promise<string | null> {
  if (!openai) return null;
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }]
  });
  return completion.choices[0]?.message?.content ?? null;
}
