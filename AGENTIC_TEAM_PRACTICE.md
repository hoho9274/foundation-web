---
title: Agentic team practice
summary: "Repo bakes its own AI-agent operating rules (doc-readiness gate, clarification loop) for downstream clones; this project itself follows homelab lab-worktree + SOP-owner conventions."
tier: core
status: active
owner_expert: ops
review_on_change: normal
last_updated: 2026-07-22T13:25:00Z
---

# Agentic team practice

## Expert roster

SOP-doc ownership follows the homelab-wide `sop-manifest.conf` roles (`owner_expert` column), which this project uses as-is:

| Role | Owns |
|---|---|
| product | GOAL.md, PROJECT_SCOPE.md, CORE_VALUE.md, EXPERIENCE_RESEARCH.md, USER_FLOW.md |
| infra | ARCHITECTURE.md, TECH_STACK.md, ACCESS.md |
| ops | AGENTIC_TEAM_PRACTICE.md |
| dev | CODING_PRACTICE.md |
| design | VISUAL_DESIGN.md |

Beyond those homelab roles, the repo itself defines an "AI Agent" persona (`AGENT_INSTRUCTIONS.md`) and a "Codex" persona (`CODEX_START_PROMPT.md`) — these are the operating instructions baked into the template for whichever coding agent works on a project scaffolded *from* this repo, not a roster of named people on foundation-web itself. No other human/agent roster is documented in the repo.

## Delegation norms

From `AGENT_INSTRUCTIONS.md` §3 (Documentation Readiness Gate) and `CLAUDE.md`, which this template hands to every downstream project's agent:

- Do not write implementation/business code before required docs (`PROJECT_BRIEF.md`, scope, data model, permission model, credentials checklist, `.env.example`) are complete — but actively help close gaps, don't just block.
- Run the iterative clarification loop: **extract** what's already known → **fill** what can be reasonably inferred → **identify gaps** (split into blocking vs. non-blocking) → **ask with a concrete suggestion** for each blocking gap (never open-ended) → **iterate** → **lock** (summarize + confirm before implementing).
- If a user/operator insists on skipping the gate, document every assumption in `docs/00_project_kickoff/assumptions.md` and flag each as a risk, per `SDLC_STANDARD.md` §6.
- Every dependency addition must be justified (why needed, alternatives, runtime/license/security impact) and logged in `docs/04_engineering/technical_decisions.md`.

## Session & worktree SOP

- Branching (`CLAUDE.md`): `main` is stable/production and is never committed to directly; work happens on `feature/*`, `fix/*`, `hotfix/*`, `chore/*`, `docs/*` branches, merged via small, focused PRs.
- Full flow (`SDLC_STANDARD.md` §1): Requirement clarification → Scope confirmation → Technical design → Task breakdown → Test case definition → Implementation → Self review → Test execution → PR → Code review → Merge → Release note → Deploy → Post-release validation, with hard-stop gates at Kickoff/Engineering/Implementation/Release readiness (§6).
- This project is worked on the homelab via the `lab` CLI's git-worktree pattern rather than a shared main clone — this very blackboard-filling task ran inside a dedicated worktree (`~/.treehouse/foundation-web-b6c4ea/1/foundation-web`, separate from `/home/luiz/projects/foundation-web`), consistent with the homelab-wide "one dev/agent session per worktree" convention.
- After any task, the agent must report per `AGENT_INSTRUCTIONS.md` §6 / `CLAUDE.md`: summary of change, files changed, how to run, how to test, known limitations, risks, recommended next action.

