import * as Sentry from '@sentry/node';
import { config } from '../config';

export function initSentry(): void {
  if (config.sentryDsn) {
    Sentry.init({
      dsn: config.sentryDsn,
      environment: config.nodeEnv,
      tracesSampleRate: 1.0
    });
  }
}
