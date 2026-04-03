import * as subscriptionRepository from '../repositories/subscription.repository';
import type { Subscription } from '@prisma/client';

export async function getSubscriptionById(id: string): Promise<Subscription | null> {
  return subscriptionRepository.findSubscriptionById(id);
}

export async function getActiveSubscription(
  subscriberId: string,
  creatorId: string
): Promise<Subscription | null> {
  return subscriptionRepository.findActiveSubscription(subscriberId, creatorId);
}
