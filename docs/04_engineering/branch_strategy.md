# Branch Strategy

## 1. Branches

| Branch | Purpose |
|---|---|
| `main` | Stable production-ready branch |
| `develop` | Optional integration branch |
| `feature/*` | New features |
| `fix/*` | Bug fixes |
| `hotfix/*` | Urgent production fixes |
| `chore/*` | Tooling, dependency, setup tasks |
| `docs/*` | Documentation only |

## 2. Rules

- Do not commit directly to `main`.
- Use PRs for changes.
- Keep branches small and focused.
- Rebase or merge latest base branch before review if needed.
- Delete merged branches.
- Use meaningful branch names.

## 3. Branch Naming Examples

```text
feature/user-login
feature/payment-checkout
fix/login-error-message
chore/setup-ci
docs/update-project-brief
```
