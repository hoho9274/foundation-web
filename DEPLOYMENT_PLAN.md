# Deployment Plan

## 1. Stage-Based Rule

| Project Stage | Deployment Requirement |
|---|---|
| POC | Local run or demo hosting is enough |
| MVP | Staging or simple hosted environment required |
| Private Beta | Staging + controlled production required |
| Production | CI/CD + rollback + monitoring required |

## 2. Deployment Design

| Item | Decision |
|---|---|
| Hosting Platform | Vercel (Hobby plan — free) |
| Runtime | Node.js 20 (Next.js 14 server) |
| Database | Supabase PostgreSQL (free tier) |
| File Storage | Not included in foundation |
| CDN | Vercel Edge Network (included) |
| Domain | Vercel auto-assigned (`*.vercel.app`) or custom domain |
| SSL | Automatic via Vercel |
| Environment Separation | Local / Production (Vercel preview deploys for staging) |
| Rollback Method | Vercel instant rollback (revert to previous deployment) |
| Backup Method | Supabase automated backups (7 days on free tier) |
| Monitoring Method | Vercel Analytics (free) + health check endpoint |

## 3. CI/CD Requirement

### MVP

- [x] GitHub Actions configured
- [x] Lint runs in CI
- [x] Type check runs in CI
- [x] Tests run in CI
- [x] Build runs in CI

### Production

- [x] Vercel preview deployments on PR
- [x] Vercel production deployment on main merge
- [ ] Approval gate (configure in GitHub branch protection)
- [x] Rollback plan (Vercel instant rollback)
- [x] Health check endpoint (`/api/health`)
- [ ] Logs and monitoring (Vercel Analytics)

## 4. Deployment Checklist

- [ ] Environment variables configured in Vercel dashboard
- [ ] Secrets stored in Vercel environment variables
- [ ] Supabase project provisioned
- [ ] Database migrations applied (profiles table + trigger, push_subscriptions table)
- [ ] OAuth providers configured in Supabase (Google, Apple)
- [ ] VAPID keys generated and configured
- [ ] Custom domain configured (if applicable)
- [ ] SSL enabled (automatic with Vercel)
- [ ] Health check passes (`/api/health`)
- [ ] Smoke test passes (register → login → dashboard)
- [ ] Rollback method tested (Vercel dashboard → Deployments → ... → Promote)
- [ ] Release notes prepared (CHANGELOG.md)

## 5. Quick Deploy Steps

1. Push to GitHub (`main` branch)
2. Install Vercel GitHub integration (https://vercel.com/integrations)
3. Import project in Vercel dashboard
4. Configure environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_VAPID_PUBLIC_KEY`
   - `VAPID_PRIVATE_KEY`
   - `VAPID_SUBJECT`
   - `NEXT_PUBLIC_APP_URL` (production URL)
5. Deploy — Vercel auto-deploys on push to main
6. Verify: visit production URL, check `/api/health`
