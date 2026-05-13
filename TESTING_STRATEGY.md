# Testing Strategy

## 1. Testing Principle

Testing should be proportional to project stage.

| Stage | Testing Expectation |
|---|---|
| Concept | Acceptance criteria only |
| POC | Basic smoke test and demo validation |
| MVP | Unit tests, key integration tests, CI validation |
| Private Beta | Regression tests, user flow tests, staging validation |
| Production | CI/CD quality gates, E2E, monitoring, rollback validation |

## 2. TDD / Acceptance Criteria Rule

For each feature:

1. Define expected behavior first.
2. Write test cases or acceptance criteria before implementation.
3. Implement the smallest working version.
4. Run tests.
5. Refactor after passing tests.
6. Do not mark the task complete without validation.

## 3. Required Test Types

| Test Type | Purpose | Required Stage |
|---|---|---|
| Unit Test | Validate isolated logic | MVP+ |
| Integration Test | Validate service/API/database interaction | MVP+ |
| E2E Test | Validate user workflow | Private Beta+ |
| Smoke Test | Confirm app starts and critical path works | POC+ |
| Regression Test | Prevent known bugs from returning | Private Beta+ |
| Security Test | Validate sensitive paths | Production |

## 4. Test Evidence

Every PR should include:

- What was tested
- How it was tested
- Test command
- Result
- Known untested areas

## 5. Sample Test Checklist

- [ ] App starts locally
- [ ] Lint passes
- [ ] Type check passes
- [ ] Unit tests pass
- [ ] Critical flow tested manually
- [ ] Error state checked
- [ ] Empty state checked
- [ ] Permission rule checked if applicable
- [ ] No secrets committed
