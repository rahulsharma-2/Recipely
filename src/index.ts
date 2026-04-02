import 'dotenv/config';

import { serve } from '@hono/node-server';
import pino from 'pino';

import { app } from './app';
import { config } from './config';
import { initSentry } from './lib/sentry';

const logger = pino({ level: config.logLevel });

initSentry();

try {
  serve({
    fetch: app.fetch,
    port: config.port
  });
  console.log(`Recipely backend is running on http://localhost:${config.port}`);
} catch (error) {
  logger.error({ error }, 'Failed to start server');
  process.exit(1);
}
