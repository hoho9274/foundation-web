# Cost Control

## 1. Cost Control Principle

At the beginning stage, prefer free-tier or low-cost SaaS services unless the project has production, compliance, or scale requirements.

The AI agent must:

1. Choose free or low-cost options for POC/MVP where practical.
2. Document free tier limits.
3. Identify when the project will exceed free tier.
4. Avoid vendor lock-in where possible.
5. Separate cost-sensitive services behind abstraction layers.
6. Provide a future migration path.

## 2. Cost Planning Table

| Service Area | Initial Option | Free Tier Available | Risk | Future Upgrade Path |
|---|---|---|---|---|
| Hosting | Vercel | Yes — 100GB bandwidth, 1M function invocations | Usage limit | Vercel Pro ($20/mo) or AWS |
| Database | Supabase | Yes — 500MB, 5GB bandwidth | Storage growth | Supabase Pro ($25/mo) or managed Postgres |
| Auth | Supabase Auth | Yes — 50k MAU | MAU limit | Supabase Pro or Auth0 |
| Push Notifications | Web Push API | Yes — unlimited (browser-native) | No third-party cost | N/A |
| SMS OTP | Twilio Verify (via Supabase) | 50 SMS/month | SMS cost | Twilio pay-as-you-go (~$0.05/SMS) |
| Monitoring | Vercel Analytics | Yes — basic web vitals | Limited data | Sentry free tier |
| File Storage | Not included in foundation | N/A | N/A | Supabase Storage (1GB free) |

## 3. Monthly Cost Estimate

| Service | Current Plan | Monthly Cost | Usage Limit | Upgrade Trigger |
|---|---|---|---|---|
| Vercel | Hobby | $0 | 100GB bandwidth, 1M functions | >100GB bandwidth or need team features |
| Supabase | Free | $0 | 500MB DB, 50k MAU, 5GB bandwidth | >500MB data or >50k users |
| Web Push API | N/A (browser-native) | $0 | Unlimited | N/A |
| Twilio (SMS) | Free (50 SMS) | $0 | 50 SMS/month | >50 SMS/month → pay-as-you-go |
| **Total** | | **$0/month** | | |

## 4. Cost Review Trigger

Perform cost review when:

- moving from POC to MVP
- moving from MVP to private beta
- moving from private beta to production
- adding AI model calls
- adding file storage
- adding external APIs
- adding real-time processing
- adding video / image / OCR pipeline
- adding paid hosting
- user count exceeds 10k (approaching Supabase free tier limit)
- database size exceeds 300MB (approaching Supabase free tier limit)
- monthly bandwidth exceeds 50GB (approaching Vercel free tier limit)
