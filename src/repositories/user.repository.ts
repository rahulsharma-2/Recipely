import { prisma } from '../lib/prisma';
import type { User } from '@prisma/client';
import type { UpdateUserInput } from '../validators/user.validator';

interface CreateUserInput {
  clerkId: string;
  username: string;
  email: string;
  bio?: string;
  avatarUrl?: string;
  country?: string;
}

export async function findUserByClerkId(clerkId: string): Promise<User | null> {
  return prisma.user.findUnique({ where: { clerkId } });
}

export async function findUserById(id: string): Promise<User | null> {
  return prisma.user.findUnique({ where: { id } });
}

export async function findUserByUsername(username: string): Promise<User | null> {
  return prisma.user.findUnique({ where: { username } });
}

export async function findUserByEmail(email: string): Promise<User | null> {
  return prisma.user.findUnique({ where: { email } });
}

export async function createUser(data: CreateUserInput): Promise<User> {
  return prisma.user.create({
    data
  });
}

export async function updateUser(id: string, data: UpdateUserInput): Promise<User> {
  return prisma.user.update({
    where: { id },
    data
  });
}
