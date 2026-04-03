import type { Context } from 'hono';
import * as Sentry from '@sentry/node';
import pino from 'pino';
import { config } from '../config';

const logger = pino({ level: config.logLevel });

export function errorMiddleware(err: Error, c: Context): Response {
  Sentry.captureException(err);
  logger.error({ err }, 'Unhandled application error');
  return c.json({ error: 'Internal Server Error' }, 500);
}
