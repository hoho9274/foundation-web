# Technical Decisions

## TD-001: Next.js 14+ with App Router

**Date**: 2026-05-13
**Status**: Accepted

### Context
The foundation web app needs a framework that handles frontend rendering, API routes, server-side logic, and middleware in a single codebase.

### Decision
Use Next.js 14+ with the App Router.

### Alternatives Considered
- **Remix**: Smaller community, fewer Supabase SSR patterns available
- **React + Vite**: Requires separate backend, manual routing, more integration work
- **SvelteKit**: Less ecosystem, smaller developer pool

### Consequences
- Positive: Full-stack in one codebase, best Supabase SSR support, Vercel free hosting
- Negative: Next.js-specific patterns are required knowledge
- Risk: Framework updates may introduce breaking changes

---

## TD-002: Supabase for Auth + Database

**Date**: 2026-05-13
**Status**: Accepted

### Context
The foundation needs authentication (email, Google, Apple, phone) and a database with minimal setup and free-tier operation.

### Decision
Use Supabase as the sole backend service for auth and database.

### Alternatives Considered
- **Auth0 + PlanetScale**: Two services, two bills, more integration work
- **Firebase**: Vendor lock-in, NoSQL not ideal for relational data
- **Clerk + Neon**: More expensive at scale, more moving parts

### Consequences
- Positive: Single service for auth + DB, generous free tier, RLS security
- Negative: Single point of failure
- Risk: Migration away from Supabase would require significant work

---

## TD-003: Tailwind CSS

**Date**: 2026-05-13
**Status**: Accepted

### Context
The foundation needs responsive design across mobile, tablet, and desktop viewports.

### Decision
Use Tailwind CSS for all styling.

### Alternatives Considered
- **CSS Modules**: More boilerplate, no design system tokens out of the box
- **styled-components**: Runtime CSS-in-JS, poor Server Component compatibility
- **Vanilla CSS**: Too much manual work for responsive design system

### Consequences
- Positive: Mobile-first responsive, zero-runtime, rapid development
- Negative: HTML can become verbose with utility classes
- Risk: Learning curve for developers unfamiliar with utility-first CSS

---

## TD-004: Web Push API (Native)

**Date**: 2026-05-13
**Status**: Accepted

### Context
The foundation needs push notification capability with no ongoing cost.

### Decision
Use the native Web Push API with service workers and the `web-push` npm library.

### Alternatives Considered
- **OneSignal**: Free tier limited to 10k subscribers, adds vendor dependency
- **Firebase Cloud Messaging**: Google-specific, complex for web-only
- **Pusher Beams**: Paid after 1k subscribers

### Consequences
- Positive: Zero cost, no vendor lock-in, browser-native
- Negative: Safari iOS has limited Web Push support
- Risk: Each browser vendor has its own push service backend

---

## TD-005: Vercel for Hosting

**Date**: 2026-05-13
**Status**: Accepted

### Context
The foundation needs a hosting platform that supports Next.js and is free to start.

### Decision
Use Vercel Hobby plan.

### Alternatives Considered
- **Cloudflare Pages**: Less mature Next.js support
- **Netlify**: More configuration needed for Next.js
- **Self-hosted**: Requires server management

### Consequences
- Positive: Best Next.js support, free tier, preview deployments
- Negative: Vendor lock-in to Vercel platform features
- Risk: Bandwidth limited to 100GB/month on free tier

---

## TD-006: ESM Module System

**Date**: 2026-05-13
**Status**: Accepted

### Context
The existing template uses CommonJS. Next.js requires ESM.

### Decision
Switch to ESM (`"type": "module"` in package.json).

### Alternatives Considered
- **Stay CommonJS**: Not possible with Next.js App Router

### Consequences
- Positive: Modern standard, tree-shaking, required by Next.js
- Negative: Some older packages may need ESM-compatible versions
- Risk: Low — ESM is the JavaScript standard

---

## TD-007: npm as Package Manager

**Date**: 2026-05-13
**Status**: Accepted

### Context
The template already uses npm.

### Decision
Keep npm.

### Alternatives Considered
- **pnpm**: Faster but requires installation
- **yarn**: Fragmented ecosystem
- **bun**: Less mature, not all packages compatible

### Consequences
- Positive: Universal availability, zero setup
- Negative: Slower installs than pnpm
- Risk: Low
