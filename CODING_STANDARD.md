# Coding Standard

## 1. General Principles

- Prefer clarity over cleverness.
- Prefer simple, modular architecture over over-engineering.
- Keep business logic testable.
- Keep UI components reusable and focused.
- Avoid hidden side effects.
- Avoid hardcoded configuration.
- Do not mix business logic, integration logic, and UI rendering unnecessarily.

## 2. Folder Rules

1. `/docs` stores planning, design, SDLC, architecture, and operation documents.
2. `/src/features` stores feature-based business modules.
3. `/src/components` stores reusable UI components only.
4. `/src/services` stores internal service logic.
5. `/src/integrations` stores external API / third-party integration logic.
6. `/src/config` stores non-secret configuration.
7. `/src/types` stores shared TypeScript types.
8. `/tests` mirrors the source structure where possible.
9. `/scripts` stores project automation, validation, seed, and maintenance scripts.
10. No secrets are allowed in committed files.
11. Every major feature must have documentation, implementation, and test coverage.

## 3. Naming Convention

| Item | Convention | Example |
|---|---|---|
| Files | kebab-case or framework standard | `user-profile.ts` |
| Components | PascalCase | `UserProfileCard` |
| Functions | camelCase | `getUserProfile` |
| Constants | UPPER_SNAKE_CASE | `MAX_UPLOAD_SIZE` |
| Types / Interfaces | PascalCase | `UserProfile` |
| Feature folder | kebab-case | `features/user-management` |

## 4. TypeScript Standard

- Use TypeScript for serious projects unless there is a specific reason not to.
- Avoid `any` unless justified.
- Define interfaces for data contracts.
- Keep API response types explicit.
- Validate external data at boundaries.

## 5. Error Handling

- Handle expected errors explicitly.
- Do not swallow errors silently.
- Use user-friendly error messages in UI.
- Log technical details where appropriate.
- Avoid exposing sensitive data in error responses.

## 6. Dependency Rule

Before adding a dependency:

- Confirm it is necessary.
- Check maintenance activity.
- Check license.
- Check bundle size / runtime cost.
- Check security concerns.
- Document the reason in `docs/04_engineering/technical_decisions.md`.

## 7. UI Implementation Rule

Every production-quality UI should consider:

- loading state
- empty state
- error state
- disabled state
- validation state
- responsive layout
- accessibility basics
- consistent spacing and typography

## 8. API Implementation Rule

APIs should define:

- request schema
- response schema
- error format
- authentication
- authorization
- validation
- rate limit if applicable
- logging requirements

## 9. Comments

Use comments to explain why, not what.

Avoid noisy comments that repeat obvious code.
