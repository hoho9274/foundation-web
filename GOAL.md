---
title: Goal
summary: "Reusable Next.js+Supabase web-app foundation/template that other projects clone to skip boilerplate; not a deployed end-user product itself."
tier: core
status: active
owner_expert: product
review_on_change: high
last_updated: 2026-07-22
---

# Goal

## Goal

<!-- lab:sync:goal:start -->
Provide a production-ready, professionally documented Next.js 14 + TypeScript + Tailwind + Supabase web-app foundation (auth, protected routes, push notifications, CI/CD, full SDLC docs) that developers clone as the starting skeleton for new projects, so they skip weeks of boilerplate and start writing business-specific features immediately. This repo is a template/archetype (hoho9274/foundation-web), not itself a deployed end-user product — success is measured by how fast and cleanly a new project can be scaffolded from it.
<!-- lab:sync:goal:end -->

## Measurable criteria

Per `PROJECT_BRIEF.md` §10 Success Criteria:

- A developer can clone the repo, fill `.env`, and have a working app with auth in under 10 minutes.
- All auth methods (email/password, Google OAuth, Apple OAuth, phone/SMS OTP) function correctly with valid Supabase credentials.
- Push notifications (Web Push API) are delivered to subscribed browsers.
- Responsive layout works on mobile (375px), tablet (768px), and desktop (1280px+) viewports.
- CI pipeline (`.github/workflows/ci.yml`: lint, typecheck, test, build) passes on every PR.
- Documentation is complete enough that a new developer needs no external guidance (see `TEMPLATE_REPO_CHECKLIST.md`).

## Current phase

<!-- lab:sync:phase:start -->
active
<!-- lab:sync:phase:end -->

