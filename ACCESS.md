---
title: Access
summary: "Template repo has no live deployment of its own; access surfaces (Supabase/Vercel/OAuth) are per-developer accounts each downstream clone provisions."
tier: core
status: active
owner_expert: infra
review_on_change: high
last_updated: 2026-07-22T13:25:00Z
---

# Access

## Public URLs

- GitHub source: https://github.com/hoho9274/foundation-web
- No evidence of a deployed live instance of this repo itself — per `DEPLOYMENT_PLAN.md` a deploy target would be a Vercel-assigned `*.vercel.app` URL or custom domain, but that's the pattern for *downstream* projects cloned from this template, not this template repo.

## Admin surfaces

Not homelab-hosted; each developer who clones this template provisions their own accounts:

- Supabase dashboard (project URL/anon/service-role keys — https://supabase.com/dashboard)
- Vercel dashboard (deployment + env vars — https://vercel.com)
- Google Cloud Console (OAuth client, optional — for Google login)
- Apple Developer portal (Service ID/keys, optional, requires paid membership — for Apple login)
- Twilio console (optional — for phone/SMS OTP via Supabase's Twilio Verify integration)
- GitHub repo Settings → Actions → Secrets (CI credentials)

## Secrets & where they live

Names only, per `.env.example` / `CREDENTIALS_CHECKLIST.md` / `SECURITY_STANDARD.md`. No values are ever committed — only `.env.example` is tracked; local values go in a gitignored `.env`, CI values in GitHub Actions repo secrets, production values in Vercel project environment variables.

| Variable | Where it's configured |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Supabase dashboard → Project → Settings → API |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` | Generated locally via `npm run generate:vapid` |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google Cloud Console (optional, Google OAuth) |
| `APPLE_CLIENT_ID`, `APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY` | Apple Developer portal (optional, requires $99/yr membership) |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_MESSAGING_SERVICE_SID` | Twilio console, wired through Supabase Auth → Phone provider (optional) |
| `APP_ENV`, `NEXT_PUBLIC_APP_URL` | Non-secret app config, set per environment |

All of the above are declared (empty) in `.env.example`. `scripts/validate-env.js` and `npm run validate:env` check presence at setup time. This repo itself carries no live secrets — it is heading toward public open-source per homelab convention, so nothing beyond variable *names* should ever land here.

