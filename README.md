# Foundation Web App

A production-ready foundation for building web applications quickly. Clone, configure environment variables, and start building your features — all on free-tier infrastructure.

**Tech Stack**: Next.js 14 (App Router) · TypeScript · Tailwind CSS · Supabase (Auth + DB) · Web Push API · Vercel

## Quick Start

```bash
# 1. Clone the repo
git clone <your-repo-url> my-app
cd my-app

# 2. Install dependencies
npm install

# 3. Copy environment template
cp .env.example .env

# 4. Set up Supabase (free)
#    - Create a project at https://supabase.com
#    - Copy Project URL → NEXT_PUBLIC_SUPABASE_URL
#    - Copy Anon Key → NEXT_PUBLIC_SUPABASE_ANON_KEY
#    - Copy Service Role Key → SUPABASE_SERVICE_ROLE_KEY

# 5. Run the SQL schema from docs/03_architecture/data_model.md
#    in Supabase SQL Editor to create profiles + push_subscriptions tables

# 6. Generate VAPID keys for push notifications
npm run generate:vapid
#    Add the output to your .env

# 7. Validate setup
npm run validate:env

# 8. Start developing
npm run dev
```

## What's Included

| Feature | Description |
|---|---|
| **Authentication** | Email/password, Google OAuth, Apple OAuth, Phone SMS OTP via Supabase Auth |
| **Protected Routes** | Middleware-based session management and route protection |
| **Push Notifications** | Web Push API with service worker, opt-in management, server-side delivery |
| **Responsive Design** | Mobile-first Tailwind CSS layout with dark mode support |
| **UI Components** | Button, Input, Card, Spinner, Toast — all with loading/error/disabled states |
| **CI/CD** | GitHub Actions pipeline (lint, typecheck, test, build) |
| **Documentation** | Full SDLC docs: project brief, architecture, data model, permissions, cost control |
| **Zero Cost** | All services on free tiers: Supabase (50k MAU), Vercel (100GB), Web Push (unlimited) |

## Project Structure

```text
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/             # Login, register, forgot password, OAuth callback
│   ├── (dashboard)/        # Protected routes (dashboard, profile)
│   └── api/                # Health check, push notification endpoints
├── components/
│   ├── ui/                 # Reusable primitives (Button, Input, Card, etc.)
│   ├── auth/               # Login form, OAuth buttons, phone auth, AuthGuard
│   ├── layout/             # Header, Footer
│   └── notifications/      # Push notification manager
├── features/auth/          # Auth server actions and types
├── integrations/supabase/  # Supabase client wrappers (browser, server, admin)
├── services/               # Push notification delivery service
├── config/                 # Non-secret app configuration
├── types/                  # Shared TypeScript types
└── utils/                  # Utility functions (cn, etc.)
```

## Commands

```bash
npm run dev           # Start dev server (localhost:3000)
npm run build         # Production build
npm run lint          # Run ESLint
npm run typecheck     # TypeScript check
npm run test          # Run Vitest
npm run validate:env  # Validate environment variables
npm run generate:vapid # Generate VAPID keys for push notifications
npm run seed          # Database setup instructions
```

## Setting Up Auth Providers

### Google OAuth
1. Create a project in [Google Cloud Console](https://console.cloud.google.com)
2. Enable OAuth consent screen
3. Create OAuth 2.0 credentials
4. Add credentials to Supabase dashboard → Authentication → Providers → Google
5. Set redirect URI: `https://[project].supabase.co/auth/v1/callback`

### Apple OAuth (requires Apple Developer $99/year)
1. Register a Service ID in Apple Developer
2. Generate a private key
3. Add credentials to Supabase dashboard → Authentication → Providers → Apple

### Phone SMS OTP
1. Create a Twilio account
2. Add Twilio credentials to Supabase dashboard → Authentication → Providers → Phone

## PWA Icons

Replace `public/icon-192.png` and `public/icon-512.png` with your app icons.

## Free Tier Limits

| Service | Free Limit |
|---|---|
| Supabase Auth | 50,000 MAU |
| Supabase DB | 500 MB |
| Vercel | 100 GB bandwidth, 1M function invocations |
| Web Push API | Unlimited |
| Twilio SMS | 50 SMS/month |

See `COST_CONTROL.md` for detailed limits and upgrade triggers.

## Documentation

- `PROJECT_BRIEF.md` — Project identity and scope
- `docs/00_project_kickoff/` — Scope, user roles, assumptions
- `docs/03_architecture/` — System architecture, data model, permissions, integrations
- `docs/04_engineering/` — Technical decisions, implementation plan
- `COST_CONTROL.md` — Free tier limits and cost planning
- `DEPLOYMENT_PLAN.md` — Vercel deployment guide
- `CREDENTIALS_CHECKLIST.md` — Required accounts and credentials

## Deployment

1. Push to GitHub
2. Install [Vercel GitHub integration](https://vercel.com/integrations)
3. Import project in Vercel
4. Configure environment variables from `.env.example`
5. Deploy — auto-deploys on push to `main`

See `DEPLOYMENT_PLAN.md` for detailed deployment steps.

## License

MIT
