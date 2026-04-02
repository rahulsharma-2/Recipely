export const config = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  databaseUrl: process.env.DATABASE_URL ?? '',
  redisUrl: process.env.REDIS_URL ?? 'redis://localhost:6379',
  clerkPublishableKey: process.env.CLERK_PUBLISHABLE_KEY ?? '',
  clerkSecretKey: process.env.CLERK_SECRET_KEY ?? '',
  sentryDsn: process.env.SENTRY_DSN ?? '',
  openaiApiKey: process.env.OPENAI_API_KEY ?? '',
  awsRegion: process.env.AWS_REGION ?? 'us-east-1',
  s3Bucket: process.env.S3_BUCKET_NAME ?? '',
  logLevel: process.env.LOG_LEVEL ?? 'info',
  corsOrigin: process.env.CORS_ORIGIN ?? '*'
} as const;
