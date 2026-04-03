# Codex Working Context

Read these files first before making product or architecture decisions:

1. `PRODUCT.md`
2. `ROADMAP.md`
3. `DECISIONS.md`
4. `TASKS.md`
5. `SESSION_NOTES.md`
6. `architecture.md`

## Product Positioning

Recipely is a food creator platform, not a recipe aggregator and not a generic social media app.

The closest mental model is:

- Medium/Substack for food creators
- creator-first publishing
- optional recipe structure inside broader food content

## Current Phase

We are building **Phase 1: MVP**.

MVP focus:

- creator profiles
- publishing
- optional recipe structure
- discovery
- search
- follow system
- verification
- AI writing assistant
- basic image upload

Do not prioritize monetization yet.

## MVP Non-Goals

For the current phase, avoid expanding scope into:

- subscriptions/payments
- premium content locking
- creator earnings dashboards
- comments/ratings/community systems
- personalization/recommendation engines
- mobile apps

These belong to later phases unless explicitly requested.

## Product Principles

- optimize for creator publishing velocity
- optimize for readable food content
- prioritize trust and identity over social noise
- prioritize follows and discovery over likes and comments
- keep recipe fields optional because content is broader than recipes

## Architecture Notes

- backend stack: Hono + TypeScript + Prisma + PostgreSQL + Redis + BullMQ
- current route/controller/service/repository layering should be preserved
- prefer clean domain boundaries over shipping logic directly inside controllers

## Session Resume Workflow

At the start of a new session:

1. read `SESSION_NOTES.md`
2. read `TASKS.md`
3. check current git branch and working tree
4. review `DECISIONS.md` before proposing scope changes

At the end of a working session:

1. update `TASKS.md`
2. update `SESSION_NOTES.md`
3. update `DECISIONS.md` if any product/technical decision changed
4. update `architecture.md` if system structure changed

## Constraints

- do not assume payments are in MVP
- do not reshape the product into a recipe-only app
- do not add social-media style features unless explicitly requested
- keep docs concise and current
