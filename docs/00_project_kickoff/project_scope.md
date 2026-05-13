# Project Scope

## 1. Objective

```text
Build a production-ready foundation web application that serves as a reusable starter
template for new web projects. The foundation provides authentication (email, Google,
Apple, phone via Supabase), push notifications (Web Push API), responsive layout
(Tailwind CSS), and CI/CD (GitHub Actions) — all on free-tier SaaS infrastructure.

Developers clone this foundation, fill in environment variables, and immediately begin
building business-specific features without spending weeks on boilerplate.
```

## 2. In Scope

- Supabase Auth integration (email/password, Google OAuth, Apple OAuth, phone SMS OTP)
- Supabase database for profile and push subscription storage
- Responsive, mobile-first UI with Tailwind CSS
- Public landing page and protected dashboard routes
- User profile page (view and edit)
- Push notification subscription and delivery via Web Push API + service worker
- CI/CD pipeline via GitHub Actions (lint, typecheck, test, build)
- Environment variable validation script
- Full SDLC documentation (project brief, scope, architecture, data model, permissions)
- Reusable UI component library (Button, Input, Card, Spinner, Toast)
- Auth pages (login, register, forgot password, OAuth callback)
- Toast notification system for in-app feedback
- Password reset and email verification flows
- PWA manifest for installable web app

## 3. Out of Scope

- Business-specific features (CRM, e-commerce, social, etc.)
- Native mobile apps (iOS/Android)
- Payment processing (Stripe, etc.)
- File upload and storage
- Email sending service (transactional emails use Supabase defaults)
- Admin dashboard with user management UI
- Team/organization/tenant management
- Advanced RBAC beyond user/admin distinction
- Third-party analytics (Google Analytics, PostHog, etc.)
- A/B testing
- Internationalization (i18n)
- E2E testing framework (Playwright/Cypress — may be added later)
- AI/ML features
- Real-time features (Supabase Realtime may be added later)
- Database migrations beyond initial schema (push_subscriptions table)

## 4. Target Users

| User | Need | Pain Point | Success Outcome |
|---|---|---|---|
| Solo Developer | Launch a new web app quickly | Wastes weeks on auth, layout, CI/CD boilerplate for every new project | Clones foundation, adds business logic, deploys in hours |
| Startup Team | Build MVP to validate an idea | Needs professional infrastructure but can't afford weeks of setup | Ships MVP with production-grade auth and responsive UI from day one |
| Agency Developer | Deliver client projects efficiently | Reinvents the same foundation for every client engagement | Standardizes on a proven foundation, reduces project setup to minutes |

## 5. Main Workflow

```text
[Developer] clones repo → fills .env with Supabase + VAPID keys → npm install && npm run dev
→ app runs locally with full auth → developer adds business features in src/features/
→ developer pushes to GitHub → CI validates → developer connects Vercel → app is live

[End User] visits app → sees landing page → clicks Login → chooses email/Google/Apple/phone
→ authenticates via Supabase → enters dashboard → manages profile → receives push notifications
```

## 6. Key Milestones

| Milestone | Target Date | Output |
|---|---|---|
| Kickoff | 2026-05-13 | Project brief and documentation completed |
| Skeleton | 2026-05-13 | Next.js + Tailwind + Supabase integration working locally |
| First Feature | 2026-05-13 | Auth system (all 4 methods) functional |
| MVP | 2026-05-13 | Full foundation: auth, notifications, responsive UI, CI/CD |
| Production | Downstream project milestone | Downstream projects handle their own production deployment |

## 7. Success Criteria

- Developer clones repo and has working auth in under 10 minutes (after filling .env)
- All four auth methods (email, Google, Apple, phone) function with valid Supabase credentials
- Push notifications deliver successfully to subscribed browsers
- UI is responsive and usable on viewports from 375px to 1280px+
- CI pipeline passes green on every PR
- Zero paid services required for foundation operation
- Documentation is complete enough for a new developer to understand and extend without external help
