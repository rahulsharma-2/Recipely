# Recipely Backend

Backend service for **Recipely**, a recipe creator platform (Medium for food creators).  
Built with **Node.js**, **Hono**, **TypeScript**, **Prisma + PostgreSQL**, **Redis**, and **BullMQ**.

## Tech Stack

- **Runtime**: Node.js (>= 20)
- **Framework**: Hono
- **Language**: TypeScript (strict)
- **ORM**: Prisma with PostgreSQL
- **Cache / Queues**:
  - Redis via `ioredis`
  - BullMQ for background jobs
- **Auth**: Clerk (JWT, via `@hono/clerk-auth`)
- **Validation**: Zod
- **Logging**: Pino
- **Security**: Helmet-style headers via `hono/secure-headers`, CORS
- **Error Tracking**: Sentry

## Project Structure

```bash
backend/
  prisma/
    schema.prisma
    migrations/
  src/
    index.ts
    app.ts
    config/
    routes/           (post, user, subscription, ai, upload, admin)
    controllers/
    services/
    repositories/
    middleware/       (auth, rateLimit, error)
    lib/              (prisma, redis, bullmq, s3, openai, resend, sentry)
    validators/
    jobs/
    types/
  .env.example
  package.json
  tsconfig.json
  Dockerfile         # (planned)
```

## Environment Variables

Copy the example file and fill in values:

```bash
cd backend
cp .env.example .env
```

Key variables (see `.env.example` for full list):

- `DATABASE_URL` – PostgreSQL connection string
- `REDIS_URL` – Redis connection string
- `PORT` – HTTP port (default: 4000)
- `NODE_ENV` – `development` | `production`
- `CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` – Clerk credentials
- `SENTRY_DSN` – Sentry DSN (optional)
- `OPENAI_API_KEY` – OpenAI key for AI routes (future)
- `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `S3_BUCKET_NAME` – S3 config

## Installation

From the repository root:

```bash
cd backend
npm install
```

Generate the Prisma client:

```bash
npm run db:generate
```

Apply database migrations:

```bash
npm run db:migrate
```

## Development

Run the development server:

```bash
cd backend
npm run dev
```

Lint:

```bash
npm run lint
```

The API will be available at:

- `http://localhost:4000`

## Production Build

Build and start:

```bash
cd backend
npm run build
npm start
```

## Docker (Service Only)

Once the `Dockerfile` is in place, you will be able to build and run the backend image:

```bash
cd backend
docker build -t recipely-backend .
docker run --env-file .env -p 4000:4000 recipely-backend
```

In the full setup, this backend will typically be run via the root `docker-compose.yml` along with PostgreSQL, Redis, and the frontend.

