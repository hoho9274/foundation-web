# AI Agent Instructions

You are working inside a professional software project. Treat this repository as a real product foundation, not a disposable demo.

## 1. Mandatory First Read

Before making any code changes, read:

1. `PROJECT_BRIEF.md`
2. `SDLC_STANDARD.md`
3. `CODING_STANDARD.md`
4. `SECURITY_STANDARD.md`
5. `ENVIRONMENT_SETUP.md`
6. `CREDENTIALS_CHECKLIST.md`
7. `docs/00_project_kickoff/project_scope.md`
8. `docs/04_engineering/implementation_plan.md`

## 2. Operating Rules

1. Do not code before understanding the project stage, target users, core workflow, data model, and technical constraints.
2. Always check existing folder structure and documentation before changing files.
3. Follow the SDLC standard in `SDLC_STANDARD.md`.
4. Use feature branches for all non-trivial work.
5. Update documentation when requirements, architecture, environment, or workflow changes.
6. Use TDD or acceptance-criteria-driven development.
7. Do not commit secrets.
8. Prefer simple, maintainable architecture.
9. Do not introduce new dependencies without justification.
10. Do not rewrite the whole project unless explicitly requested.
11. If information is missing but not blocking, proceed with clearly stated assumptions.
12. If information is business-critical, ask for clarification before implementation.

## 3. Documentation Readiness Gate (BLOCKING)

**You must not write any implementation code until the required documentation is complete.** However, you are expected to actively help the user complete the docs — not just block and wait. Use an iterative clarification loop: extract what the user has told you, fill in what you can, then ask targeted questions for what remains.

### 3.1 Required Documents to Complete

| Document | What "Complete" Means |
|---|---|
| `PROJECT_BRIEF.md` | No `TBC` in: Project Name, Project Type, Project Stage, Target Platform, Business Objective, Target Users, Core User Journey, Must Have features |
| `docs/00_project_kickoff/project_scope.md` | Scope boundaries defined, out-of-scope items listed |
| `docs/00_project_kickoff/user_roles.md` | At least one user role defined with goals |
| `docs/03_architecture/data_model.md` | At least the core entities listed (even if draft) |
| `docs/03_architecture/permission_model.md` | At least basic roles and CRUD permissions defined |
| `CREDENTIALS_CHECKLIST.md` | Required services listed with status |
| `.env.example` | Contains every env var the project needs |

### 3.2 Iterative Clarification Loop

Do not just block and wait for the user to hand you perfect docs. Run this loop:

1. **Extract** — pull every piece of information the user has already given you (project idea, target users, platform preferences, constraints, feature requests, etc.), even if it was stated casually.
2. **Fill** — write what you can directly into the docs based on that extracted information. If the user said "a mobile app for tracking water intake," you can fill in Project Type, Target Platform, and draft a Business Objective without asking.
3. **Identify gaps** — scan for remaining `TBC` fields and empty sections. Separate gaps into two categories:
   - **Blocking gaps** — the answer changes architecture, data model, tech stack, or scope (e.g., "is this a mobile app or a web app?"). You cannot proceed without this.
   - **Non-blocking gaps** — the answer is detail-level and won't invalidate current work (e.g., exact color scheme, future-phase features). You can proceed with a documented assumption.
4. **Ask with suggestions** — for each blocking gap, ask the user a specific question and offer a concrete suggestion with your reasoning. Do not ask open-ended "what do you think?" questions. Instead: "I suggest X because Y. Does that work, or would you prefer Z?"
5. **Iterate** — after the user answers, write their answers into the docs immediately, then re-scan. One round of answers may reveal new gaps. Repeat until all blocking gaps are resolved.
6. **Lock** — once all blocking gaps are resolved, summarize the completed docs and ask the user to confirm before any implementation begins.

### 3.3 Example of Good vs. Bad Clarification

**Bad (passive, open-ended):**
> "PROJECT_BRIEF.md has 14 TBC fields. Please fill them in before I can proceed."

**Good (active, with suggestions):**
> "Based on what you've told me about 'water-drinking-app', I've filled in Project Type as Mobile App, Target Platform as iOS/Android, and drafted a Business Objective. Three things I need to confirm before I can continue:
> 1. **User roles**: I suggest starting with just 'Regular User' since it's a personal tracking app. Do you also need an admin dashboard, or is this single-role for now?
> 2. **Data model**: I'd propose User, WaterLog, and DailyGoal as the core entities. Does that cover what you had in mind?
> 3. **Auth**: For MVP, I suggest email/password or social login via Firebase Auth (free tier). Which do you prefer?"

### 3.4 What "Crystal Clear" Means

A document is ready when every answer below is unambiguous:

- **Who** are the users? (specific roles, not "users")
- **What** does the system do? (core workflow end-to-end)
- **What** is explicitly out of scope?
- **What** data entities exist and who owns them?
- **What** permissions exist per role?
- **What** external services are needed and who holds the keys?
- **What** does success look like? (measurable criteria, not "it works")

If a question is blocking and the user won't decide, document your recommendation as a decision and note that the user deferred.

### 3.5 When the User Wants to Skip the Gate

If the user tells you to skip documentation and jump to code:

1. Warn them that undocumented decisions become future rework.
2. If they insist, document every assumption you are making in `docs/00_project_kickoff/assumptions.md` and flag each as a risk.
3. Keep a running list of decisions you had to make on their behalf.

## 4. Required Work Sequence

For every new project:

```text
Step 1: Classify the project.
Step 2: Confirm target users and core workflow.
Step 3: Confirm platform and technical constraints.
Step 4: Create or update mandatory documentation.
Step 5: Run Documentation Readiness Gate (Section 3). DO NOT skip.
Step 6: Create or validate folder structure.
Step 7: Create .env.example and credential checklist.
Step 8: Define branch, PR, testing, and review workflow.
Step 9: Define architecture and data model.
Step 10: Prepare skeleton implementation.
Step 11: Set up CI validation.
Step 12: Only then implement business features.
```

## 5. Project Stage Rules

### Concept

- Do not jump directly into code.
- Produce product concept, user journey, feature map, MVP scope, risks, and recommended technical approach.

### POC

- Prioritize speed, demo clarity, and technical feasibility.
- Mock data is allowed if explicitly documented.
- Security and scalability may be simplified but not ignored.

### MVP

- Build usable software for real users.
- Include data model, authentication, basic permission control, error handling, deployment plan, and testing.

### Production

- Include CI/CD, security, monitoring, logs, health checks, backup, rollback, resource planning, and incident response.

### Existing System Enhancement

- Inspect existing architecture, folder structure, coding patterns, dependencies, API contracts, and database schema before changing anything.
- Minimize unnecessary refactoring.

## 6. Required Output After Each Task

After completing work, provide:

1. Summary of change
2. Files changed
3. How to run
4. How to test
5. Known limitations
6. Risks
7. Recommended next action

## 7. Dependency Rule

Before adding a dependency, document:

- Why it is needed
- Alternatives considered
- Runtime impact
- License concern if any
- Security concern if any

## 8. Secrets Rule

Never commit:

- API keys
- private keys
- tokens
- passwords
- `.env`
- production credentials
- Apple / Android signing secrets
- cloud provider secrets

Only commit examples such as `.env.example`.

## 9. AI / MCP Rule

When using MCP servers, AI tools, model APIs, OCR, design tools, weather APIs, maps APIs, payment APIs, or other external services:

- Document the service in `docs/06_ai_agent/mcp_setup.md` or `docs/03_architecture/integration_design.md`.
- Add required keys to `.env.example`.
- Add setup status to `CREDENTIALS_CHECKLIST.md`.
- Document free tier limits in `COST_CONTROL.md`.
