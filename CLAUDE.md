# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repo Purpose

This is a professional SDLC-first starter template for AI-assisted software projects. It is cloned as the starting point for new projects. When a project has been initialized from this template, the agent's first task is to validate the structure and prepare it for that specific project — not to implement business features immediately.

## Commands

```bash
npm install               # Install dependencies
npm run dev               # Run app with tsx (src/index.ts)
npm run build             # Compile TypeScript (tsc)
npm run lint              # ESLint
npm run typecheck         # tsc --noEmit
npm run test              # vitest run
npm run validate:env      # Validate required env vars exist
npm run seed              # Run seed-data.js script
```

## Architecture & Folder Rules

- `/src/features` — feature-based business modules (kebab-case folders)
- `/src/components` — reusable UI components only
- `/src/services` — internal service/business logic
- `/src/integrations` — external API / third-party integration code
- `/src/config` — non-secret configuration
- `/src/types` — shared TypeScript types
- `/scripts` — automation, validation, seed, and maintenance scripts
- `/config` — example config files (app.config.example.ts, env.schema.example, etc.)
- `/tests` — mirrors `/src` structure; `/tests/fixtures`, `/tests/integration`, `/tests/e2e`
- `/docs` — all planning and design documents, organized by phase (00–06)

## Mandatory Pre-Code Reading

Before making any code changes, always read:
1. `AGENT_INSTRUCTIONS.md`
2. `PROJECT_BRIEF.md`
3. `SDLC_STANDARD.md`
4. `CODING_STANDARD.md`
5. `SECURITY_STANDARD.md`
6. `ENVIRONMENT_SETUP.md`
7. `CREDENTIALS_CHECKLIST.md`
8. `docs/04_engineering/implementation_plan.md`

## Documentation Readiness Gate (BLOCKING)

**Do not write implementation code until required docs are complete.** But you must actively help complete them — don't just block and wait.

Use the iterative clarification loop from `AGENT_INSTRUCTIONS.md` Section 3:

1. **Extract** everything the user has told you (project idea, users, platform, constraints).
2. **Fill** what you can directly into the docs — don't ask about things you can reasonably infer.
3. **Identify gaps** — separate blocking gaps (affect architecture/scope) from non-blocking gaps (detail-level).
4. **Ask with suggestions** — for each blocking gap, offer a concrete recommendation with reasoning. Never ask open-ended "what do you think?".
5. **Iterate** — write the user's answers into the docs, re-scan, repeat until all blocking gaps are closed.
6. **Lock** — summarize the completed docs and confirm before implementing.

If the user insists on skipping the gate, document every assumption in `docs/00_project_kickoff/assumptions.md` and flag each as a risk.

## SDLC & Workflow

**All work follows the SDLC flow in `SDLC_STANDARD.md`:**
- Requirement clarification → Scope confirmation → Technical design → Task breakdown → Test case definition → Implementation → Self review → Test execution → PR → Code review → Merge → Release note → Deploy → Post-release validation

**Stage-based gates** (from `SDLC_STANDARD.md`):
- **Concept**: Product brief, user journey, rough architecture. No code yet.
- **POC**: Speed and demo clarity; mock data allowed if documented.
- **MVP**: Data model, auth, basic RBAC, deployment plan, CI validation. No mock data.
- **Production**: CI/CD, monitoring, rollback, security review, backup, incident response.

**Do not implement before clarifying**: objective, scope, user roles, data model, acceptance criteria.

## Branch Strategy

- `main` — stable production. Never commit directly to main.
- `feature/*`, `fix/*`, `hotfix/*`, `chore/*`, `docs/*`
- All changes via PRs; keep branches small and focused.

## Key Conventions

- TypeScript with strict mode, CommonJS modules, ES2022 target
- Files: kebab-case; Components: PascalCase; Functions: camelCase; Constants: UPPER_SNAKE_CASE
- Avoid `any` unless justified; define interfaces for data contracts
- No secrets committed — only `.env.example` is committed; use GitHub Actions secrets for CI/CD
- Every new dependency must be justified and documented in `docs/04_engineering/technical_decisions.md`
- Testing expectations scale with project stage (smoke/POC → unit+integration/MVP → E2E/production)
- Vitest for testing; ESLint with `@typescript-eslint/recommended`

## After Completing Work

Output per `AGENT_INSTRUCTIONS.md`: summary of change, files changed, how to run, how to test, known limitations, risks, recommended next action.
