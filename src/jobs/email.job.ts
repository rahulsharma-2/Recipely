import { createWorker } from '../lib/bullmq';

export interface EmailJobData {
  to: string;
  subject: string;
  body: string;
}

export function registerEmailWorker(): void {
  createWorker<EmailJobData>('email', async ({ data }) => {
    // TODO: Send email via Resend
    console.log('Email job:', data);
  });
}
