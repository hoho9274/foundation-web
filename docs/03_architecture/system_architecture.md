# System Architecture

## 1. Architecture Summary

```text
Browser → Next.js (Vercel) → Supabase (Auth + PostgreSQL)
                              ↘ Browser Push Services (FCM/Mozilla/WNS) → Service Worker → Notification
```

## 2. Architecture Type

- [ ] Simple Monolith
- [x] Modular Monolith (Next.js full-stack)
- [ ] Microservices
- [ ] Serverless
- [ ] Mobile + Backend
- [x] Static Frontend + API (hybrid: SSG pages + API routes)
- [ ] Other: TBC

## 3. System Context

```text
User Browser → Next.js App Router (RSC + API Routes) → Supabase Auth + PostgreSQL
                 ↘ Service Worker ← Browser Push Service ← web-push (API Route)
                 ↘ Google/Apple OAuth → Supabase Auth
                 ↘ Twilio SMS → Supabase Auth (Phone OTP)
```

## 4. Major Components

| Component | Responsibility | Notes |
|---|---|---|
| Next.js App Router | Server-side rendering, API routes, middleware, routing | Deployed on Vercel (free tier) |
| Supabase Auth | User registration, login, OAuth, phone OTP, session management | Free tier: 50k MAU |
| Supabase PostgreSQL | User profiles, push subscriptions storage | Free tier: 500MB |
| Service Worker | Push event listener, notification display, click handling | Browser-native, no dependency |
| GitHub Actions | CI/CD pipeline (lint, typecheck, test, build) | Free for public repos |
| Integration Layer | Supabase SDK wrappers, web-push service | All third-party calls isolated in /src/integrations |

## 5. Technical Decisions

Document key decisions in `docs/04_engineering/technical_decisions.md`.

### Key Decisions Summary

| ID | Decision | Rationale |
|---|---|---|
| TD-001 | Next.js 14+ App Router | Full-stack, best Supabase SSR support, Vercel free hosting |
| TD-002 | Supabase for Auth + DB | Single service, all auth methods, generous free tier |
| TD-003 | Tailwind CSS | Mobile-first responsive, zero-runtime, rapid development |
| TD-004 | Web Push API (native) | Zero cost, no vendor lock-in, browser-native |
| TD-005 | Vercel hosting | Best Next.js support, free tier, preview deployments |
| TD-006 | ESM module system | Required by Next.js, modern standard |
| TD-007 | npm package manager | Universal availability, zero setup |
