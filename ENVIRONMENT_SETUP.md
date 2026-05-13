# Environment Setup

## 1. Runtime

| Item | Value |
|---|---|
| Node.js Version | TBC |
| Package Manager | npm / pnpm / yarn / bun |
| TypeScript | Yes / No |
| Framework | TBC |
| Database | TBC |
| Hosting | TBC |

## 2. Local Setup

```bash
cp .env.example .env
npm install
npm run validate:env
npm run typecheck
npm run test
npm run dev
```

Adjust commands based on the selected framework and package manager.

## 3. Environment Files

| File | Purpose | Commit? |
|---|---|---|
| `.env.example` | Documents required environment variables | Yes |
| `.env` | Local secret values | No |
| `.env.local` | Framework-specific local secrets | No |
| `.env.staging` | Staging secrets | No |
| `.env.production` | Production secrets | No |

## 4. Required Environment Variables

Update `.env.example` whenever a new external service is introduced.

## 5. Environment Validation

This starter includes `scripts/validate-env.js` as a simple placeholder validation script. The agent should update it based on actual required variables.

## 6. Troubleshooting

| Issue | Action |
|---|---|
| Missing env var | Update `.env` based on `.env.example` |
| Package install fails | Check Node version and package manager |
| Build fails | Run lint, typecheck, and tests separately |
| CI fails | Compare CI environment variables with local setup |
