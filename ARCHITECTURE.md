---
title: Architecture
summary: "Modular-monolith Next.js App Router app on Vercel, backed by Supabase (Auth+Postgres) and native Web Push; no custom backend beyond Next API routes."
tier: core
status: active
owner_expert: infra
review_on_change: high
last_updated: 2026-07-22T13:25:00Z
---

# Architecture

## Topology

Per `docs/03_architecture/system_architecture.md`:

```text
Browser → Next.js (Vercel) → Supabase (Auth + PostgreSQL)
                              ↘ Browser Push Services (FCM/Mozilla/WNS) → Service Worker → Notification
```

Full context:

```text
User Browser → Next.js App Router (RSC + API Routes) → Supabase Auth + PostgreSQL
                 ↘ Service Worker ← Browser Push Service ← web-push (API Route)
                 ↘ Google/Apple OAuth → Supabase Auth
                 ↘ Twilio SMS → Supabase Auth (Phone OTP)
```

Architecture type: modular monolith (Next.js full-stack) with a static-frontend + API hybrid (SSG pages + API routes). No microservices, no separate backend service.

## Components

Per `docs/03_architecture/system_architecture.md` §4:

| Component | Responsibility |
|---|---|
| Next.js App Router (`src/app`) | SSR, API routes, middleware, routing; deployed on Vercel free tier |
| Supabase Auth | Registration, login, OAuth (Google/Apple), phone OTP, session management (free tier: 50k MAU) |
| Supabase PostgreSQL | Stores `profiles` and `push_subscriptions` (free tier: 500MB) |
| Service Worker | Push event listener, notification display/click handling (browser-native, no dependency) |
| GitHub Actions (`.github/workflows/ci.yml`) | CI: lint, typecheck, test, build |
| Integration layer (`src/integrations/supabase/*`) | All third-party/Supabase SDK calls isolated here |

Source layout (`src/`): `app/` (App Router pages incl. `(auth)` and `(dashboard)` route groups + `api/health`, `api/push/*`), `components/{ui,auth,layout,notifications}`, `features/auth/` (server actions), `integrations/supabase/` (browser/server/admin/middleware clients), `services/notification.service.ts`, `config/`, `types/`, `utils/`.

## Data & volumes

Per `docs/03_architecture/data_model.md`: three entities — `auth.users` (Supabase-managed), `public.profiles` (1:1 with user, auto-created via DB trigger on signup), `public.push_subscriptions` (1:N per user, one row per browser/device). Schema + RLS policies are defined as raw SQL in `data_model.md` §5 and must be run manually in the Supabase SQL Editor (no migration tooling / Supabase CLI in this template — see open question in `PROJECT_BRIEF.md` §13). No file storage, no other volumes — this is a stateless Next.js deploy with all persistence in Supabase Postgres.

## Deploy model

Per `DEPLOYMENT_PLAN.md`: hosting is Vercel (Hobby/free plan), runtime Node.js 20 (Next.js 14 server), database Supabase Postgres (free tier), CDN via Vercel Edge Network, SSL automatic. Environments: Local + Production, with Vercel preview deploys standing in for staging. Rollback via Vercel's instant-rollback (revert to previous deployment); backups via Supabase's automated 7-day backups (free tier). Monitoring: Vercel Analytics (free) + `/api/health` health-check endpoint. CI/CD: GitHub Actions runs lint/typecheck/test/build on PRs (`ci.yml`); an actual deploy pipeline is only a placeholder (`.github/workflows/deploy-template.yml` — "Replace this workflow with the actual deployment steps," not yet implemented). This repo itself is a template and, per available evidence, is not currently deployed anywhere — deployment only happens for projects scaffolded *from* it.

