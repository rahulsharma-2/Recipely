import * as userRepository from '../repositories/user.repository';
import type { UpdateUserInput } from '../validators/user.validator';
import type { User } from '@prisma/client';

interface ClerkUserProfile {
  clerkId: string;
  email: string;
  username?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  imageUrl?: string | null;
}

export async function getUserByClerkId(clerkId: string): Promise<User | null> {
  return userRepository.findUserByClerkId(clerkId);
}

export async function getUserById(id: string): Promise<User | null> {
  return userRepository.findUserById(id);
}

export async function getUserByUsername(username: string): Promise<User | null> {
  return userRepository.findUserByUsername(username);
}

function slugifyUsername(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
}

async function generateUniqueUsername(profile: ClerkUserProfile): Promise<string> {
  const baseCandidates = [
    profile.username,
    [profile.firstName, profile.lastName].filter(Boolean).join('-'),
    profile.email.split('@')[0],
    `user-${profile.clerkId.slice(-6)}`
  ]
    .map((value) => (value ? slugifyUsername(value) : ''))
    .filter(Boolean);

  const base = baseCandidates[0] ?? `user-${profile.clerkId.slice(-6)}`;

  for (let index = 0; index < 20; index += 1) {
    const candidate = index === 0 ? base : `${base}-${index + 1}`;
    const existing = await userRepository.findUserByUsername(candidate);
    if (!existing) return candidate;
  }

  return `user-${profile.clerkId.slice(-10).toLowerCase()}`;
}

export async function ensureUserFromClerk(profile: ClerkUserProfile): Promise<User> {
  const existingByClerkId = await userRepository.findUserByClerkId(profile.clerkId);
  if (existingByClerkId) {
    return existingByClerkId;
  }

  const existingByEmail = await userRepository.findUserByEmail(profile.email);
  if (existingByEmail) {
    return existingByEmail;
  }

  const username = await generateUniqueUsername(profile);

  return userRepository.createUser({
    clerkId: profile.clerkId,
    username,
    email: profile.email,
    avatarUrl: profile.imageUrl ?? undefined
  });
}

export async function updateUser(id: string, data: UpdateUserInput): Promise<User | null> {
  const existing = await userRepository.findUserById(id);
  if (!existing) return null;
  return userRepository.updateUser(id, data);
}
