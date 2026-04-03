import { Queue, Worker, type Job } from 'bullmq';
import { config } from '../config';

const connection = {
  host: new URL(config.redisUrl).hostname,
  port: Number(new URL(config.redisUrl).port) || 6379
};

export function createQueue<T>(name: string): Queue<T> {
  return new Queue<T>(name, { connection });
}

export function createWorker<T>(name: string, processor: (job: Job<T>) => Promise<void>): Worker<T> {
  return new Worker<T>(name, processor, { connection });
}
