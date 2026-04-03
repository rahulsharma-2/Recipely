import { z } from 'zod';

const postStatusEnum = z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']);

export const createPostSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(2000),
  content: z.string().optional(),
  ingredients: z.unknown().optional(),
  steps: z.unknown().optional(),
  cookingTime: z.number().int().positive().optional(),
  servings: z.number().int().positive().optional(),
  isPremium: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
  coverImageUrl: z.string().url().optional(),
  status: postStatusEnum.optional()
});

export const updatePostSchema = createPostSchema.partial();

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
