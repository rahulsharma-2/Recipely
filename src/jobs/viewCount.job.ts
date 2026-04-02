import { prisma } from '../lib/prisma';
import { createWorker } from '../lib/bullmq';

export interface ViewCountJobData {
  postId: string;
}

export function registerViewCountWorker(): void {
  createWorker<ViewCountJobData>('viewCount', async ({ data }) => {
    await prisma.post.update({
      where: { id: data.postId },
      data: { viewCount: { increment: 1 } }
    });
  });
}
