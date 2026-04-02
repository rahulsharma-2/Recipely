import * as userRepository from '../repositories/user.repository';
import type { UpdateUserInput } from '../validators/user.validator';
import type { User } from '@prisma/client';

export async function getUserByClerkId(clerkId: string): Promise<User | null> {
  return userRepository.findUserByClerkId(clerkId);
}

export async function getUserById(id: string): Promise<User | null> {
  return userRepository.findUserById(id);
}

export async function getUserByUsername(username: string): Promise<User | null> {
  return userRepository.findUserByUsername(username);
}

export async function updateUser(id: string, data: UpdateUserInput): Promise<User | null> {
  const existing = await userRepository.findUserById(id);
  if (!existing) return null;
  return userRepository.updateUser(id, data);
}
