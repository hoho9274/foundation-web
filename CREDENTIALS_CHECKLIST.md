# Credentials Checklist

This file tracks required accounts, credentials, API keys, and platform setup. Do not store secret values here.

## 1. Source Control

- [ ] GitHub organization / personal repo created
- [ ] Repo visibility confirmed
- [ ] Branch protection enabled
- [ ] CODEOWNERS configured
- [ ] PR template configured
- [ ] Issue templates configured
- [ ] GitHub Actions enabled
- [ ] GitHub Actions secrets configured:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`

## 2. Environment

- [ ] Local development environment confirmed (Node.js 20+)
- [ ] `.env.example` created
- [ ] `.env` created from `.env.example`
- [ ] Environment validation script configured (`npm run validate:env`)

## 3. Package / Runtime

- [x] Node.js version: 20+
- [x] Package manager: npm
- [x] TypeScript: strict mode
- [x] Framework: Next.js 14+ (App Router)
- [x] Lint: ESLint (`eslint-config-next`)
- [x] Formatter: ESLint
- [x] Test runner: Vitest

## 4. Supabase Setup Checklist

- [ ] Supabase account created (https://supabase.com)
- [ ] Supabase project created
- [ ] Project URL noted → `NEXT_PUBLIC_SUPABASE_URL`
- [ ] Anon key noted → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] Service role key noted → `SUPABASE_SERVICE_ROLE_KEY` (keep secret!)
- [ ] Database schema created (run SQL from `docs/03_architecture/data_model.md`)
- [ ] RLS policies verified

### Supabase Auth Providers

- [ ] Email/Password auth enabled (Supabase dashboard → Authentication → Providers)
- [ ] Google OAuth configured:
  - [ ] Google Cloud Console project created
  - [ ] OAuth consent screen configured
  - [ ] Client ID + Client Secret → Supabase dashboard
  - [ ] Authorized redirect URI: `https://[project].supabase.co/auth/v1/callback`
- [ ] Apple OAuth configured (optional, requires Apple Developer $99/yr):
  - [ ] Apple Developer account confirmed
  - [ ] Service ID, Key ID, Team ID → Supabase dashboard
  - [ ] Private key → Supabase dashboard
- [ ] Phone Auth configured (optional):
  - [ ] Twilio account created
  - [ ] Twilio credentials → Supabase dashboard
  - [ ] SMS template configured

## 5. Web Push (VAPID) Setup

- [ ] VAPID keys generated (`npm run generate:vapid`)
- [ ] Public key → `NEXT_PUBLIC_VAPID_PUBLIC_KEY`
- [ ] Private key → `VAPID_PRIVATE_KEY`
- [ ] Subject → `VAPID_SUBJECT` (mailto:admin@yourapp.com)

## 6. Vercel Setup Checklist

- [ ] Vercel account created (https://vercel.com)
- [ ] GitHub integration installed
- [ ] Project imported from GitHub
- [ ] Environment variables configured in Vercel:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
  - [ ] `NEXT_PUBLIC_VAPID_PUBLIC_KEY`
  - [ ] `VAPID_PRIVATE_KEY`
  - [ ] `VAPID_SUBJECT`
  - [ ] `NEXT_PUBLIC_APP_URL` (production URL)
- [ ] Custom domain configured (optional)

## 7. Credential Handling Rules

- Do not store secret values in this file.
- Store local secrets in `.env`.
- Store CI secrets in GitHub Actions secrets.
- Store production secrets in Vercel environment variables.
- Rotate keys if exposed.
- Separate local, staging, and production keys.
