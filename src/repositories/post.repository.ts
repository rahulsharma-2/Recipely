import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma';
import type { Post } from '@prisma/client';
import type { CreatePostInput } from '../validators/post.validator';
import type { UpdatePostInput } from '../validators/post.validator';

export async function createPost(authorId: string, data: CreatePostInput): Promise<Post> {
  return prisma.post.create({
    data: {
      authorId,
      title: data.title,
      description: data.description,
      content: data.content,
      ingredients: data.ingredients ?? undefined,
      steps: data.steps ?? undefined,
      cookingTime: data.cookingTime,
      servings: data.servings,
      isPremium: data.isPremium ?? false,
      tags: data.tags ?? [],
      coverImageUrl: data.coverImageUrl
    }
  });
}

export async function findPostById(id: string): Promise<Post | null> {
  return prisma.post.findUnique({ where: { id } });
}

export async function updatePost(id: string, data: UpdatePostInput): Promise<Post> {
  return prisma.post.update({
    where: { id },
    data: {
      title: data.title,
      description: data.description,
      content: data.content,
      ingredients: data.ingredients as Prisma.InputJsonValue | undefined,
      steps: data.steps as Prisma.InputJsonValue | undefined,
      cookingTime: data.cookingTime,
      servings: data.servings,
      isPremium: data.isPremium,
      status: data.status,
      tags: data.tags,
      coverImageUrl: data.coverImageUrl
    }
  });
}

export async function deletePost(id: string): Promise<Post> {
  return prisma.post.delete({ where: { id } });
}
