# MCP Setup

## 1. MCP Requirement

| MCP / Tool Server | Needed? | Purpose | Access Scope | Notes |
|---|---:|---|---|---|
| File System | TBC | Repo access | Project folder only | TBC |
| GitHub | TBC | Issues / PR / repo automation | Repo-level | TBC |
| Database | TBC | Query / migration assistance | Dev/Staging only | TBC |
| Browser / Search | TBC | Research / documentation | Public web | TBC |
| Design Tool | TBC | Wireframes / UI design | TBC | Pencil / Figma / etc. |
| Custom API | TBC | Domain-specific action | TBC | TBC |

## 2. MCP Rules

- Limit tool access to minimum required scope.
- Do not expose production secrets to general-purpose agents.
- Use read-only access unless write access is required.
- Document all connected tools.
- Log important AI-driven operations where appropriate.

## 3. Environment Variables

Add required MCP-related variables to `.env.example`.
