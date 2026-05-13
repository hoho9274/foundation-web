# Assumptions

Document assumptions here. Do not hide assumptions inside code.

| ID | Assumption | Impact | Validation Needed? | Owner |
|---|---|---|---|---|
| AS-001 | Developer has a free Supabase account | Auth + DB won't work without it | No — documented in setup guide | Developer |
| AS-002 | Developer has a free Vercel account | Deployment won't work without it | No — documented in setup guide | Developer |
| AS-003 | Developer has a GitHub account | CI/CD requires GitHub | No — documented in setup guide | Developer |
| AS-004 | Target browsers support Web Push API (Chrome, Firefox, Edge, Safari 16+) | Safari iOS users won't receive push | Yes — detect and show unsupported message | Developer |
| AS-005 | Developer knows TypeScript, React, and Next.js basics | Steeper learning curve otherwise | No — README provides guidance | Developer |
| AS-006 | Apple OAuth requires Apple Developer account ($99/year) | Apple sign-in won't work without it | No — Apple OAuth is optional | Developer |
| AS-007 | Phone SMS OTP is optional (requires Twilio credentials) | Phone auth won't work without it | No — Twilio setup documented | Developer |
| AS-008 | Single-tenant deployment per project | No multi-tenant isolation | No — downstream projects add tenant logic | Developer |
| AS-009 | Node.js 20+ installed on developer machine | Next.js won't work on older Node | No — documented in README | Developer |
| AS-010 | Downstream projects add their own Supabase tables | Foundation provides only profiles + push_subscriptions | No — documented in data model | Developer |
| AS-011 | No regulated data handled by foundation | Compliance features not included | Yes — downstream projects must validate | Developer |
| AS-012 | Google OAuth is primary social login; Apple OAuth is secondary | Google works for all developers; Apple requires $99/year | No — reflects real-world constraints | Developer |
| AS-013 | Free tier limits are acceptable for MVP stage | May need upgrade before production scale | Yes — cost review at MVP→Production gate | Developer |
| AS-014 | Supabase RLS policies are sufficient for data protection | Database-level enforcement | Yes — test RLS policies before production | Developer |
| AS-015 | Vercel GitHub integration auto-deploys main branch | Production deploy requires Vercel setup | No — documented in deployment runbook | Developer |
