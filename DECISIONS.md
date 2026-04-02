# Decisions

Record important product and technical decisions here.

## 2026-04-02

### Product

- Recipely is a creator-first food publishing platform, not a recipe aggregator.
- The primary MVP goal is to validate publishing, discovery, and creator-following behavior.
- Monetization is explicitly out of MVP scope.
- Posts are generic blog posts with optional recipe structure, not recipe-only entities.
- Verification is part of MVP because trust and credibility matter early.
- Follow is a higher-priority engagement primitive than like/comment for phase 1.

### Documentation

- `PRODUCT.md` is the main product source of truth.
- `architecture.md` describes the current backend state.
- `TASKS.md` tracks execution state.
- `SESSION_NOTES.md` is the handoff file for the next session.

### Architecture

- Existing layered backend structure should be preserved:
  `routes -> controllers -> services -> repositories`.
- Payment-related schema/code may exist early, but product work should still prioritize MVP features first.
