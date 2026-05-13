# Deployment Runbook

## 1. Pre-deployment

- [ ] Confirm target environment
- [ ] Confirm release version
- [ ] Confirm environment variables
- [ ] Confirm database migrations if any
- [ ] Confirm rollback plan
- [ ] Confirm maintenance window if needed

## 2. Deployment Steps

```bash
npm ci
npm run lint
npm run typecheck
npm run test
npm run build
```

Actual deployment command: TBC

## 3. Post-deployment Validation

- [ ] Health check passes
- [ ] Login works if applicable
- [ ] Critical workflow works
- [ ] Logs checked
- [ ] Monitoring checked
- [ ] Stakeholders informed

## 4. Rollback

Rollback method: TBC
