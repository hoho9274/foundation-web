# Template Setup Guide

This guide explains how to turn this folder into the reusable starter repository.

## 1. Create GitHub Repository

Recommended repository name:

```text
vibe-code-professional-starter
```

Recommended visibility:

- Private for internal use
- Public only after reviewing license, owner details, and removing internal references

## 2. Initial Git Commands

```bash
git init
git add .
git commit -m "Initial professional AI-assisted project starter"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

## 3. GitHub Settings

Enable:

- Branch protection for `main`
- Require PR before merge
- Require status checks
- Require CODEOWNERS review if team-based
- Disable force push to `main`
- Enable GitHub Actions

## 4. Recommended Branch Protection

For `main`:

- [ ] Require a pull request before merging
- [ ] Require approvals
- [ ] Require status checks to pass
- [ ] Require branches to be up to date before merging
- [ ] Require conversation resolution
- [ ] Restrict who can push to matching branches
- [ ] Do not allow force pushes
- [ ] Do not allow deletions

## 5. First Codex Task

Use `CODEX_START_PROMPT.md`.

## 6. For Every New Project

Clone this repo, then immediately update:

- `PROJECT_BRIEF.md`
- `README.md`
- `CREDENTIALS_CHECKLIST.md`
- `.env.example`
- `docs/00_project_kickoff/*`
- `docs/01_product/*`
- `docs/03_architecture/*`
- `docs/04_engineering/implementation_plan.md`

Then ask the AI agent to prepare the project-specific skeleton.
