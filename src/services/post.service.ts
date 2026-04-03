import * as postRepository from '../repositories/post.repository';
import type { CreatePostInput, UpdatePostInput } from '../validators/post.validator';
import type { Post } from '@prisma/client';

export async function createPost(authorId: string, data: CreatePostInput): Promise<Post> {
  return postRepository.createPost(authorId, data);
}

export async function getPostById(id: string): Promise<Post | null> {
  return postRepository.findPostById(id);
}

export async function updatePost(id: string, data: UpdatePostInput): Promise<Post | null> {
  const existing = await postRepository.findPostById(id);
  if (!existing) return null;
  return postRepository.updatePost(id, data);
}

export async function deletePost(id: string): Promise<Post | null> {
  const existing = await postRepository.findPostById(id);
  if (!existing) return null;
  return postRepository.deletePost(id);
}
