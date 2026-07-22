---
title: Coding practice
summary: "TypeScript-strict, folder-role rules (features/components/services/integrations), Vitest with stage-proportional test scope, small feature-branch PRs."
tier: core
status: active
owner_expert: dev
review_on_change: normal
last_updated: 2026-07-22T13:25:00Z
---

# Coding practice

## Style

Per `CODING_STANDARD.md` and `CLAUDE.md`:

- TypeScript with strict mode; avoid `any` unless justified; define interfaces for data contracts; validate external data at boundaries.
- Naming: files kebab-case, components PascalCase, functions camelCase, constants UPPER_SNAKE_CASE, types/interfaces PascalCase, feature folders kebab-case.
- Folder-role rules are load-bearing: `/src/features` = feature-based business modules; `/src/components` = reusable UI only; `/src/services` = internal service/business logic; `/src/integrations` = external API/third-party code; `/src/config` = non-secret config; `/src/types` = shared types; `/scripts` = automation/validation/seed/maintenance; `/tests` mirrors `/src`.
- No secrets in committed files — only `.env.example` is committed.
- Prefer clarity over cleverness, simple/modular over over-engineered, avoid hidden side effects and hardcoded config; don't mix business logic, integration logic, and UI rendering unnecessarily.
- Every production-quality UI should account for loading/empty/error/disabled/validation states, responsive layout, accessibility basics, consistent spacing/typography.
- Comments explain *why*, not *what*.

## Testing

Per `TESTING_STRATEGY.md`, test rigor scales with project stage (Concept → acceptance criteria only; POC → smoke test; MVP → unit + key integration + CI; Private Beta → regression + user-flow + staging; Production → CI/CD quality gates + E2E + monitoring). This foundation is at MVP stage. Test runner: Vitest (`npm run test` / `npm run test:watch`), with `@testing-library/react` + jsdom for component tests; existing suite lives in `tests/unit/` (`cn.test.ts`, `health-check.test.ts`, `notification.service.test.ts`) plus `tests/fixtures/`, with `tests/integration/` and `tests/e2e/` scaffolded but currently empty (README placeholders only — no Playwright/E2E yet, deferred per `PROJECT_BRIEF.md`). TDD/acceptance-criteria rule: define expected behavior → write test cases first → implement smallest working version → run tests → refactor → never mark complete without validation. Every PR should state what was tested, how, the test command, the result, and known untested areas.

## Commits & PRs

Per `CLAUDE.md` Branch Strategy and `SDLC_STANDARD.md`:

- `main` is stable production and is never committed to directly.
- Branch prefixes: `feature/*`, `fix/*`, `hotfix/*`, `chore/*`, `docs/*`; all changes land via PRs; keep branches small and focused.
- Definition of Done (`SDLC_STANDARD.md` §3): code implemented, tests pass, lint passes, typecheck passes, docs updated, PR reviewed, no secrets committed, known limitations documented, deployment impact assessed, acceptance criteria satisfied.
- CI (`.github/workflows/ci.yml`) runs on PRs/pushes to `main`/`develop`: `npm run validate:env`, `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` — all must pass.
- New dependencies require justification (necessity, maintenance activity, license, bundle size/runtime cost, security) documented in `docs/04_engineering/technical_decisions.md`.
- After each task, report: summary of change, files changed, how to run, how to test, known limitations, risks, recommended next action (`AGENT_INSTRUCTIONS.md` §6).

