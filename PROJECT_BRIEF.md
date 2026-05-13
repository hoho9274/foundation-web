# Project Brief

## 1. Project Identity

| Field | Value |
|---|---|
| Project Name | Foundation Web App |
| Codename | foundation-web |
| Repository Name | foundation-web |
| Project Owner | Developer (self-serve via template clone) |
| Technical Owner | Developer (self-serve via template clone) |
| Business Sponsor | Developer (self-serve via template clone) |
| Start Date | 2026-05-13 |
| Target First Demo Date | Immediate (foundation is ready out of the box) |
| Target MVP Date | Immediate (foundation is the MVP) |

## 2. Project Classification

### Project Type

Select one or more:

- [x] Web App
- [ ] Mobile App
- [ ] SaaS Platform
- [ ] Internal Tool
- [ ] AI Agent
- [ ] API / Backend Service
- [ ] Dashboard / BI Tool
- [ ] Automation
- [ ] Browser Extension
- [ ] Desktop App
- [x] Other: Foundation Starter Template — a reusable web app foundation that developers clone and build upon.

### Project Stage

- [ ] Concept
- [ ] POC
- [x] MVP
- [ ] Private Beta
- [ ] Production
- [ ] Enhancement to Existing System

### Target Platform

- [x] Web
- [ ] iOS
- [ ] Android
- [ ] Desktop
- [ ] Backend only
- [x] Cross-platform (responsive web — works on mobile and desktop browsers)
- [ ] Other: TBC

### Technical Freedom

- [x] AI-recommended stack
- [ ] User-defined stack
- [ ] Existing company stack
- [ ] Hybrid / TBC

## 3. Business Objective

Describe the problem this project solves.

```text
Every new web application project starts with the same weeks of boilerplate: authentication,
database setup, notification infrastructure, responsive layout, CI/CD pipelines, and
environment configuration. This repetitive foundation work delays the moment a developer
can write their first line of business logic.

Foundation Web App solves this by providing a production-ready, professionally structured
web application skeleton. Developers clone the repo, fill in their Supabase and Vercel
environment variables, and immediately begin building their unique features. The foundation
handles auth (email, Google, Apple, phone), push notifications, responsive design, and
GitHub operations — all on free-tier SaaS infrastructure.
```

## 4. Target Users

| User Type | Description | Primary Goal |
|---|---|---|
| Solo Developer | Independent developer launching a new web app | Clone foundation, add business logic, deploy to production in hours not weeks |
| Startup Team | Small team building an MVP | Skip boilerplate, validate product idea quickly with professional infrastructure |
| Agency Developer | Developer building client projects | Standardize project foundation, reduce setup time per engagement |

## 5. Core User Journey

Describe the main workflow from start to finish.

```text
1. Developer clones the foundation-web repository
2. Developer creates a free Supabase project and copies the URL + anon key
3. Developer generates VAPID keys for push notifications
4. Developer fills in .env with Supabase and VAPID credentials
5. Developer runs npm install && npm run dev
6. App starts locally with full auth (email, Google, Apple, phone) and responsive UI
7. Developer begins adding business-specific features in src/features/
8. Developer pushes to GitHub — CI runs lint, typecheck, test, build
9. Developer connects Vercel for automatic deployments
10. End users visit the deployed app — auth works, notifications work, UI is responsive
```

## 6. Scope

### Must Have

- Email/password authentication via Supabase Auth
- OAuth login via Google and Apple
- Phone number / SMS OTP login via Supabase Auth
- Responsive layout (mobile-first, works on all screen sizes)
- Protected routes (dashboard accessible only when authenticated)
- Push notification subscription and delivery via Web Push API
- CI/CD pipeline (lint, typecheck, test, build) via GitHub Actions
- Environment variable validation
- Full documentation (project brief, scope, architecture, data model, permissions)
- Landing page (public)
- User profile page (protected)

### Should Have

- Dark mode support
- PWA manifest for installable web app
- Toast notification system for in-app alerts
- Password reset flow
- Email verification flow
- Session persistence across page reloads

### Future / Not Now

- Team/organization management
- Role-based access control beyond user/admin
- Admin dashboard
- Payment integration
- File upload/storage
- Email sending (transactional)
- Analytics integration
- A/B testing framework
- Internationalization (i18n)
- E2E testing with Playwright

### Explicitly Out of Scope

- Business-specific features (these are for downstream projects to add)
- Mobile native apps (iOS/Android — foundation is web-only)
- Backend API beyond what Next.js API routes provide
- Database schema beyond what Supabase Auth provides + push_subscriptions
- Third-party integrations beyond Supabase
- Payment processing
- AI/ML features

## 7. Data Overview

| Entity | Owner | Created By | Updated By | Deleted By | Notes |
|---|---|---|---|---|---|
| User (mirrors auth.users) | Supabase Auth | System (on register) | User (profile) | User (account deletion) | Managed by Supabase Auth |
| Profile | User | System (on first login) | User | System (on user delete) | Public metadata in public.profiles |
| PushSubscription | User | System (on subscribe) | System (on refresh) | User (on unsubscribe) | Web push tokens in public.push_subscriptions |

## 8. Permission Overview

| Role | View Own | Edit Own | Delete Own | View All | Manage Users |
|---|---|---|---|---|---|
| Authenticated User | Yes | Yes | Yes | No | No |
| Admin | Yes | Yes | Yes | Yes | Yes |

## 9. Integration Overview

| Integration | Purpose | Required Stage | Credential Owner | Notes |
|---|---|---|---|---|
| Supabase Auth | Email, Google, Apple, Phone authentication | MVP | Developer | Free tier: 50k MAU |
| Supabase Database | PostgreSQL for profiles and push subscriptions | MVP | Developer | Free tier: 500MB |
| Web Push API | Browser push notifications | MVP | Developer | Free, requires VAPID keys |
| Vercel | Hosting and deployment | MVP | Developer | Free tier: Hobby plan |
| GitHub Actions | CI/CD | MVP | Developer | Free for public repos |

## 10. Success Criteria

The project is considered successful when:

- A developer can clone the repo, fill .env, and have a working app with auth in under 10 minutes
- All auth methods (email, Google, Apple, phone) function correctly with valid Supabase credentials
- Push notifications are delivered to subscribed browsers
- Responsive layout works on mobile (375px), tablet (768px), and desktop (1280px+) viewports
- CI pipeline passes (lint, typecheck, test, build) on every PR
- Documentation is complete enough that a new developer needs no external guidance

## 11. Constraints

| Constraint Type | Constraint |
|---|---|
| Budget | Free-tier SaaS only. No paid services required for foundation operation. |
| Timeline | Foundation should be fully usable immediately |
| Technology | Next.js, TypeScript, Tailwind CSS, Supabase |
| Compliance | No regulated data handling in foundation (downstream projects add compliance) |
| Resource | Single developer should be able to understand and extend the foundation |

## 12. Assumptions

- Developer has or can create a free Supabase account
- Developer has or can create a free Vercel account
- Developer has or can create a free GitHub account
- Target browsers support Web Push API (Chrome, Firefox, Edge — Safari has limited support)
- Developer is familiar with TypeScript, React, and Next.js basics
- Downstream projects will add their own database tables within the Supabase project
- Apple OAuth requires an Apple Developer account ($99/year) for production use

## 13. Open Questions

- Should the foundation include example database migrations (Supabase CLI)?
- Should the foundation include a Supabase local dev setup (supabase start)?
- How much example business logic is useful vs. distracting in a foundation template?
