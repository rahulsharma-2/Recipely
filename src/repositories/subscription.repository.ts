import { prisma } from '../lib/prisma';
import type { Subscription } from '@prisma/client';

export async function findSubscriptionById(id: string): Promise<Subscription | null> {
  return prisma.subscription.findUnique({ where: { id } });
}

export async function findActiveSubscription(
  subscriberId: string,
  creatorId: string
): Promise<Subscription | null> {
  return prisma.subscription.findFirst({
    where: {
      subscriberId,
      creatorId,
      status: 'ACTIVE'
    }
  });
}
