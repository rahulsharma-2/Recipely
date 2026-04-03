# Recipely Backend Architecture

This document describes the current backend structure in `backend/` and the state of the initial setup.

## Overview

The backend is a Node.js service written in TypeScript using Hono as the HTTP framework. It follows a layered structure:

- `routes` handle URL mapping
- `controllers` parse requests and return responses
- `services` contain business logic
- `repositories` talk to Prisma/database
- `lib` contains infrastructure clients and integrations

Current stack:

- Node.js 20+
- TypeScript
- Hono
- Prisma + PostgreSQL
- Redis + BullMQ
- Clerk authentication
- Zod validation
- S3 helper layer
- OpenAI helper layer
- Sentry

## Directory Layout

```text
backend/
  prisma/
    schema.prisma
  src/
    index.ts
    app.ts
    config/
    controllers/
    jobs/
    lib/
    middleware/
    repositories/
    routes/
    services/
    types/
    validators/
  .env.example
  .gitignore
  architecture.md
  package.json
  README.md
  tsconfig.json
```

## Request Flow

Typical request flow:

1. Request enters Hono app in `src/app.ts`
2. Global middleware runs:
   - health check shortcut
   - secure headers
   - CORS
   - Clerk auth middleware when configured
   - rate limiting
3. Request is dispatched to a route module
4. Controller validates/authenticates the request
5. Service applies business logic
6. Repository uses Prisma to read/write data
7. Controller returns JSON response

## Main Entry Points

- `src/index.ts`
  - loads environment variables
  - initializes Sentry
  - starts the Hono server

- `src/app.ts`
  - creates the Hono app
  - configures middleware
  - mounts route groups
  - attaches global error handling

## Route Groups

Mounted route prefixes:

- `/posts`
- `/users`
- `/subscriptions`
- `/ai`
- `/upload`
- `/admin`

Current status:

- `posts`: partially implemented
- `users`: partially implemented
- `subscriptions`: scaffolded, mostly placeholder
- `ai`: basic implementation exists
- `upload`: route exists, controller is placeholder
- `admin`: placeholder

## Data Model

The Prisma schema currently defines:

- `User`
- `Post`
- `Follow`
- `Subscription`
- `SavedPost`
- `VerificationRequest`

Enums currently defined:

- `PostStatus`
- `SubscriptionStatus`
- `PaymentProvider`
- `VerificationStatus`

This is a reasonable first-pass schema for a creator platform with publishing, premium content, follows, and subscriptions.

## Infrastructure Layer

Files under `src/lib` are the integration boundary:

- `prisma.ts`: shared Prisma client
- `redis.ts`: Redis connection helper
- `bullmq.ts`: queue/worker factory
- `openai.ts`: OpenAI client bootstrap
- `s3.ts`: file upload/delete helpers
- `sentry.ts`: Sentry initialization

## Jobs

Current workers:

- `viewCount.job.ts`
  - implemented
  - increments post view count via Prisma

- `email.job.ts`
  - scaffold only
  - still missing actual email sending logic

Important note: job files exist, but worker registration/startup is not yet wired from the main app entrypoint.

## Validation and Auth

- Request validation uses Zod validators in `src/validators`
- Auth depends on Clerk via `@hono/clerk-auth`
- In development, if `CLERK_SECRET_KEY` is missing, Clerk middleware is disabled intentionally

## Initial Setup Already Done

The following setup work is already present:

- project scaffolding
- package/dependency setup
- TypeScript configuration
- ESLint configuration
- environment example file
- Hono server bootstrap
- middleware setup
- Prisma schema
- service/repository separation
- basic integrations for Redis, BullMQ, S3, OpenAI, and Sentry
- build and lint scripts

Verified state:

- `npm run build` passes
- `npm run lint` passes

## Remaining Work

The following areas still need implementation or cleanup:

- add and maintain `.gitignore`
- finish placeholder controllers:
  - subscriptions
  - upload
  - admin
  - posts list endpoint
- wire actual background worker startup
- add database migrations if they are not yet committed
- implement payment flow for subscriptions
- implement upload handling around S3
- implement email delivery integration
- add tests
- add Dockerfile if containerized setup is required

## Notes On Repository Hygiene

At the time of inspection:

- `.gitignore` was missing
- `node_modules/`, `dist/`, and `.env` were visible in the working tree

Those files should not normally be committed. The added `.gitignore` covers the current local setup.
