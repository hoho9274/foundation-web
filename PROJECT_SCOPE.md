---
title: Project scope
summary: "Web app starter template covering auth/protected-routes/push/CI/docs; explicitly excludes business logic, native apps, and paid services."
tier: core
status: active
owner_expert: product
review_on_change: high
last_updated: 2026-07-22T13:25:00Z
---

# Project scope

## Background

<!-- lab:sync:background:start -->
_(synced from dashboard factsheet)_
<!-- lab:sync:background:end -->

## In scope

Per `PROJECT_BRIEF.md` §6 Scope:

**Must have**: email/password auth, Google OAuth, Apple OAuth, phone/SMS OTP (all via Supabase Auth); responsive mobile-first layout; protected routes (dashboard behind auth); Web Push subscription + server-side delivery; GitHub Actions CI (lint, typecheck, test, build); env-var validation; full SDLC documentation set; public landing page; protected profile page.

**Should have**: dark mode, PWA manifest, toast notifications, password reset, email verification, session persistence across reloads.

**Future / not now**: team/org management, RBAC beyond user/admin, admin dashboard, payments, file upload/storage, transactional email, analytics, A/B testing, i18n, Playwright E2E.

## Out of scope

Per `PROJECT_BRIEF.md` §6 Explicitly Out of Scope:

- Business-specific features — those are for downstream projects (scaffolded *from* this template) to add.
- Native mobile apps (iOS/Android) — foundation is responsive web only.
- Any backend API beyond what Next.js API routes provide.
- Any database schema beyond what Supabase Auth provides plus `profiles` and `push_subscriptions`.
- Third-party integrations beyond Supabase.
- Payment processing, AI/ML features.

## Constraints

Per `PROJECT_BRIEF.md` §11:

- **Budget**: free-tier SaaS only (Supabase, Vercel, Web Push, GitHub Actions) — no paid services required to operate the foundation. Apple OAuth is the one optional exception, requiring a $99/yr Apple Developer account.
- **Timeline**: the foundation must be usable immediately on clone (no build-out period).
- **Technology**: locked to Next.js 14 (App Router), TypeScript, Tailwind CSS, Supabase — see `TECH_STACK.md`.
- **Compliance**: no regulated data handling in the foundation itself; downstream projects own their own compliance needs.
- **Resource**: a single developer must be able to understand and extend the foundation without a team.
- **Process**: `AGENT_INSTRUCTIONS.md` / `CLAUDE.md` impose a Documentation Readiness Gate — AI agents must not write business-feature code before required docs (`PROJECT_BRIEF.md`, scope, data model, permission model, credentials checklist, `.env.example`) are complete for the *downstream* project cloned from this template.

