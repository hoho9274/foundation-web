# SDLC Standard

## 1. Required Flow

```text
Requirement Clarification
→ Scope Confirmation
→ Technical Design
→ Task Breakdown
→ Test Case Definition
→ Implementation
→ Self Review
→ Test Execution
→ Pull Request
→ Code Review
→ Merge
→ Release Note
→ Deployment
→ Post-release Validation
```

## 2. Definition of Ready

A task is ready for implementation only when:

- Objective is clear.
- User role is clear.
- Business value is clear.
- Acceptance criteria exist.
- Data impact is understood.
- Permission impact is understood.
- UI impact is understood if applicable.
- Integration impact is understood if applicable.
- Test approach is clear.
- Non-functional requirements are considered.

## 3. Definition of Done

A task is done only when:

- Code is implemented.
- Tests pass.
- Lint passes.
- Type check passes.
- Documentation is updated.
- PR is reviewed.
- No secrets are committed.
- Known limitations are documented.
- Deployment impact is assessed.
- Acceptance criteria are satisfied.

## 4. Stage-Based SDLC Standard

| Project Stage | Required Discipline |
|---|---|
| Concept | Product brief, user journey, rough architecture, risk list |
| POC | Demo workflow, technical feasibility, mock data rules, basic test evidence |
| MVP | PRD, data model, auth, basic RBAC, deployment plan, CI validation |
| Private Beta | Staging, user feedback loop, logging, release notes, known limitation register |
| Production | CI/CD, monitoring, rollback, security review, backup, incident response |

## 5. AI Agent SDLC Rules

1. Do not implement before clarifying objective, scope, user roles, and data model.
2. For each feature, create or update the relevant requirement document.
3. For each feature, create acceptance criteria before coding.
4. For each feature, write or define tests before or during implementation.
5. Every implementation must be linked to a feature branch.
6. Every completed feature must go through PR review.
7. The AI agent must explain:
   - what changed
   - why it changed
   - what files were changed
   - how to test
   - known limitations
8. Do not merge directly into `main`.
9. Do not introduce new dependencies without explaining why.
10. Do not create hidden credentials, hardcoded tokens, or untracked setup requirements.

## 6. Gate Enforcement (BLOCKING)

**Each gate is a hard stop.** The agent must not proceed to the next milestone unless the current gate's checklist is fully satisfied.

However, the agent must actively help the user pass each gate — not just block and wait.

- When a gate has unchecked items, the agent should extract what the user has already provided, fill in what can be reasonably inferred, then ask specific, suggestion-backed questions for what remains.
- Ask one round of focused questions at a time — don't dump every missing field on the user at once.
- If the user instructs the agent to skip a gate, the agent must document every skipped item and the user's instruction in `docs/00_project_kickoff/assumptions.md`.
- The agent must actively verify gate readiness — do not assume the user has completed their part.

For the full iterative clarification procedure, see `AGENT_INSTRUCTIONS.md` Section 3.

## 6. Required Milestone Gates

### Gate 1 — Kickoff Ready

- [ ] Project brief completed
- [ ] Project type and stage confirmed
- [ ] Target platform confirmed
- [ ] Core users confirmed
- [ ] Must-have features listed
- [ ] Out-of-scope items listed

### Gate 2 — Engineering Ready

- [ ] Folder structure created
- [ ] Environment setup documented
- [ ] Credential checklist created
- [ ] Data model drafted
- [ ] Permission model drafted
- [ ] Integration list drafted
- [ ] Testing strategy drafted

### Gate 3 — Implementation Ready

- [ ] Acceptance criteria exist
- [ ] Branch created
- [ ] Test cases defined
- [ ] Technical risks documented
- [ ] Dependency changes approved

### Gate 4 — Release Ready

- [ ] CI passes
- [ ] Test evidence available
- [ ] Documentation updated
- [ ] Release notes drafted
- [ ] Rollback plan documented
- [ ] Production checklist reviewed if applicable
