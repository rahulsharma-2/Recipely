import { z } from 'zod';

export const updateUserSchema = z.object({
  username: z.string().min(2).max(50).optional(),
  bio: z.string().max(500).optional(),
  avatarUrl: z.string().url().optional(),
  country: z.string().max(2).optional()
});

export type UpdateUserInput = z.infer<typeof updateUserSchema>;
