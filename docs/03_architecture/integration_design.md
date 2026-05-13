# Integration Design

## 1. Integration Inventory

| Service | Purpose | Stage Needed | Credential | Free Tier Limit | Notes |
|---|---|---|---|---|---|
| Supabase Auth | Email, Google, Apple, Phone auth | MVP | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 50k MAU | Server-side sessions via `@supabase/ssr` |
| Supabase PostgreSQL | Profiles, push subscriptions | MVP | Same as above + `SUPABASE_SERVICE_ROLE_KEY` | 500MB | RLS enforced |
| Web Push API | Browser push notifications | MVP | `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` | Unlimited (free) | Browser-native, no third-party service |
| Google OAuth | Sign in with Google | MVP | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Free | Configured in Supabase dashboard |
| Apple OAuth | Sign in with Apple | Optional | `APPLE_CLIENT_ID`, `APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY` | $99/year Apple Developer | Requires Apple Developer membership |
| Twilio (via Supabase) | Phone SMS OTP | Optional | `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN` | 50 SMS/month | Configured in Supabase dashboard |
| Vercel | Hosting + deployment | MVP | Vercel account + GitHub integration | 100GB bandwidth | Auto-deploys from GitHub |

## 2. Integration Rules

- Wrap third-party services inside `/src/integrations`.
- Do not call third-party SDKs directly from UI components.
- Keep credentials in environment variables.
- Document webhook endpoints if any.
- Document API limits and retry strategy.

### Supabase Integration Rules
- Browser client: `src/integrations/supabase/client.ts` — singleton, uses `createBrowserClient`
- Server client: `src/integrations/supabase/server.ts` — per-request, uses `createServerClient` with cookies
- Middleware client: `src/integrations/supabase/middleware.ts` — for `src/middleware.ts` session refresh
- Admin client: `src/integrations/supabase/admin.ts` — service role, server-only, bypasses RLS
- All Supabase calls go through these wrappers; UI components never import `@supabase/supabase-js` directly

### Web Push Integration Rules
- Public VAPID key: exposed via `NEXT_PUBLIC_VAPID_PUBLIC_KEY`
- Private VAPID key: server-only, used by `web-push` library
- Subscriptions stored in `public.push_subscriptions` with RLS
- Stale subscriptions (410 Gone) cleaned up automatically
- Service worker registered from client-side only

## 3. Failure Handling

| Integration | Failure Scenario | User Impact | Fallback |
|---|---|---|---|
| Supabase Auth | Invalid credentials | Inline error on login form | User retries |
| Supabase Auth | Network error | "Connection error" toast | Auto-retry on next action |
| Supabase Auth | OAuth provider down | Error on callback page | User tries alternative login method |
| Supabase DB | Query error | Generic error state on page | Retry with backoff |
| Web Push | Permission denied | "Notifications blocked" message | User re-enables in browser settings |
| Web Push | Subscription expired (410) | Transparent cleanup | Re-subscribe on next visit |
| Web Push | Push service unavailable | Error logged, queued | Retry on next send |
| SMS OTP | Twilio delivery failed | "Failed to send code" message | User requests new OTP |
| SMS OTP | Rate limited | "Too many attempts" message | User waits and retries |
