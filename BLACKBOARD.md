---
project: foundation-web
started: 2026-07-22
phase: active
last_updated: 2026-07-22T13:28:49Z
last_trigger: sync
required_sections: [overview, backlog_ref, design_index]
---

# Project Blackboard — foundation-web

## Overview

`foundation-web` (GitHub: hoho9274/foundation-web) is a Next.js 14 + TypeScript + Tailwind + Supabase web-app **template/archetype repo**, not a deployed end-user product. It ships auth (email/password, Google/Apple OAuth, phone OTP via Supabase Auth), protected routes, Web Push notifications, a full SDLC documentation set (`docs/00`–`06`), and a GitHub Actions CI pipeline (lint/typecheck/test/build) — all runnable on free-tier infrastructure (Supabase + Vercel). It bakes in its own AI-agent operating rules (`AGENT_INSTRUCTIONS.md`, `CLAUDE.md`, `SDLC_STANDARD.md`) so downstream projects cloned from it inherit a documentation-first, gated workflow. History so far is a single "Initial commit: foundation-web v0.1.0" — the repo is freshly scaffolded, not yet iterated on. `docs/04_engineering/testing_plan.md`, `docs/01_product/*`, and `docs/06_ai_agent/*` are present as doc-set scaffolding (not read for this pass; worth checking for drift on future sessions). No live deployment of this repo exists — deployment only applies to projects scaffolded from it.

## SOP index

<!-- lab:sop-index:start -->
| File | Title | Summary | Status | Updated |
|------|-------|---------|--------|---------|
| GOAL.md | Goal | Reusable Next.js+Supabase web-app foundation/template that other projects clone to skip boilerplate; not a deployed end-user product itself. | active | 2026-07-22 |
| PROJECT_SCOPE.md | Project scope | Web app starter template covering auth/protected-routes/push/CI/docs; explicitly excludes business logic, native apps, and paid services. | active | 2026-07-22T13:25:00Z |
| ARCHITECTURE.md | Architecture | Modular-monolith Next.js App Router app on Vercel, backed by Supabase (Auth+Postgres) and native Web Push; no custom backend beyond Next API routes. | active | 2026-07-22T13:25:00Z |
| TECH_STACK.md | Tech stack | Next.js 14 App Router + TypeScript + Tailwind on Vercel, Supabase for auth/DB, native Web Push — all free-tier. | active | 2026-07-22T13:25:00Z |
| ACCESS.md | Access | Template repo has no live deployment of its own; access surfaces (Supabase/Vercel/OAuth) are per-developer accounts each downstream clone provisions. | active | 2026-07-22T13:25:00Z |
| AGENTIC_TEAM_PRACTICE.md | Agentic team practice | Repo bakes its own AI-agent operating rules (doc-readiness gate, clarification loop) for downstream clones; this project itself follows homelab lab-worktree + SOP-owner conventions. | active | 2026-07-22T13:25:00Z |
| CODING_PRACTICE.md | Coding practice | TypeScript-strict, folder-role rules (features/components/services/integrations), Vitest with stage-proportional test scope, small feature-branch PRs. | active | 2026-07-22T13:25:00Z |
<!-- lab:sop-index:end -->

## Agent routing guide

| If you are… | Read | Update |
|---|---|---|
| Designing / changing structure | ARCHITECTURE.md, TECH_STACK.md | ARCHITECTURE.md |
| Defining or checking outcomes | GOAL.md, PROJECT_SCOPE.md | GOAL.md (via dashboard factsheet) |
| Touching URLs, admin surfaces, secrets | ACCESS.md | ACCESS.md (names + pointers only — NEVER values) |
| Delegating / spawning sessions | AGENTIC_TEAM_PRACTICE.md | AGENTIC_TEAM_PRACTICE.md |
| Writing code | CODING_PRACTICE.md | CODING_PRACTICE.md |
| Logging a decision/failure/commit | (this file, sections below) | via `lab blackboard append-*` |

## Live state

### Backlog

- **[backlog]** backlog  `backlog`
- **[todo]** todo  `todo`
- **[in-progress]** in-progress  `in-progress`
- **[review]** review  `review`
- **[done]** done  `done`

### Live sessions

<!-- lab-bb: live-sessions -->
_(auto-populated: transient tmux sessions currently working project)_

### Living design

Searched `/home/luiz/homelab` and `~/.claude` for docs/specs/plans carrying `project: foundation-web` frontmatter (2026-07-22): none found. No living-design docs exist for this project outside the repo's own `docs/02_design/` set (`design_system.md`, `screen_map.md`, `ux_flow.md`, `wireframe_notes.md`), which are template scaffolding, not project-specific design decisions.

### Dashboard cross-reference

| Section | Link |
|---------|------|
| Overview | http://localhost:3003/projects/foundation-web |
| Kanban | http://localhost:3003/projects/foundation-web/kanban |
| Resources | http://localhost:3003/projects/foundation-web/resources |

## Decision log

_(append-only)_

## Failure log

_(append-only)_

## Commit trail

_(append-only; rotated 200 entries)_
