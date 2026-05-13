# Prompt Library

Reusable prompts for AI-assisted development.

## 1. Project Initialization Prompt

```text
Read the project documentation and prepare this repo for a new software project. Do not implement business features yet. First confirm project classification, update documentation, validate folder structure, prepare environment setup, and propose the skeleton implementation plan.
```

## 2. Feature Implementation Prompt

```text
Implement the feature described in the relevant user story and acceptance criteria. Before coding, confirm data impact, permission impact, UI impact, and test approach. Use a feature branch and update documentation.
```

## 3. Code Review Prompt

```text
Review this PR as a senior software engineer. Check correctness, security, maintainability, tests, edge cases, documentation, and hidden assumptions. Provide blocking issues, non-blocking suggestions, and approval status.
```

## 4. Production Readiness Prompt

```text
Assess whether this project is production-ready. Review security, monitoring, logs, health checks, CI/CD, deployment, rollback, backup, resource usage, and known limitations. Return a prioritized gap list.
```
