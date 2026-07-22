---
title: Tech stack
summary: "Next.js 14 App Router + TypeScript + Tailwind on Vercel, Supabase for auth/DB, native Web Push — all free-tier."
tier: core
status: active
owner_expert: infra
review_on_change: normal
last_updated: 2026-07-22T13:25:00Z
---

# Tech stack

## Languages & frameworks

- TypeScript (strict mode), ES2022 target, ESM modules (`"type": "module"` in `package.json`)
- Next.js ^14.2.0 (App Router, RSC + API routes)
- React ^18.3.0 / react-dom ^18.3.0
- Tailwind CSS ^3.4.0 (mobile-first, dark mode supported) + PostCSS + autoprefixer
- ESLint ^8.57.0 with `eslint-config-next` + `@typescript-eslint`
- Vitest ^1.6.0 (+ `@testing-library/react`, `@testing-library/jest-dom`, jsdom) for unit tests

## Infrastructure

- Hosting: Vercel (Hobby/free plan) — see `ARCHITECTURE.md` Deploy model and `DEPLOYMENT_PLAN.md`
- Backend-as-a-service: Supabase (Auth + PostgreSQL), free tier — 50k MAU auth, 500MB DB
- CI: GitHub Actions (`.github/workflows/ci.yml` — lint, typecheck, test, build on every PR/push to `main`/`develop`; `deploy-template.yml` is a placeholder, not wired up)
- Package manager: npm (npm ci in CI); Node.js 20+ required (`CREDENTIALS_CHECKLIST.md`)
- No containerization/Docker in this repo — deploy target is Vercel's managed Next.js runtime

## Key dependencies

Runtime (`package.json` dependencies):

| Package | Version | Purpose |
|---|---|---|
| `@supabase/ssr` | ^0.5.0 | Supabase SSR-aware client helpers (browser/server/middleware) |
| `@supabase/supabase-js` | ^2.45.0 | Supabase client SDK |
| `web-push` | ^3.6.0 | Server-side Web Push delivery (VAPID) |
| `clsx` + `tailwind-merge` | ^2.1.1 / ^3.6.0 | Class-name composition (`src/utils/cn.ts`) |

Dev-only: `typescript` ^5.4.0, `@typescript-eslint/*` ^7.0.0, `tailwindcss`/`postcss`/`autoprefixer`, `vitest`/`jsdom`/`@testing-library/*`, `@types/*`. No database migration CLI, no e2e framework (Playwright explicitly deferred — see `PROJECT_BRIEF.md` "Future / Not Now").

