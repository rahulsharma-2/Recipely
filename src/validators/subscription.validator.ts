import { z } from 'zod';

export const createSubscriptionSchema = z.object({
  creatorId: z.string().min(1),
  paymentProvider: z.enum(['RAZORPAY', 'STRIPE']),
  pricePerMonth: z.number().int().positive()
});

export const cancelSubscriptionSchema = z.object({
  subscriptionId: z.string().min(1)
});

export type CreateSubscriptionInput = z.infer<typeof createSubscriptionSchema>;
export type CancelSubscriptionInput = z.infer<typeof cancelSubscriptionSchema>;
