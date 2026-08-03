# Code Review Checklist — Node.js Backend

Use this alongside `/code-review` for consistent, thorough review of backend changes.

## Requirements & Acceptance
- [ ] Implementation matches issue description or task
- [ ] All acceptance criteria are met
- [ ] No scope creep or unrelated changes

## Security
- [ ] No secrets in code (API keys, tokens, credentials, passwords)
- [ ] Sensitive env vars use `.env.example` or documented defaults
- [ ] Input validation at all system boundaries (HTTP, DB, external APIs)
- [ ] SQL injection / NoSQL injection: parameterized queries only
- [ ] CORS, CSRF, rate limiting configured if applicable
- [ ] Authentication/authorization logic reviewed

## TypeScript & Type Safety
- [ ] No `any` types; use proper types or `unknown` with guards
- [ ] Error types are handled (not swallowed, not generic)
- [ ] Async operations typed correctly (Promise resolution, void vs. async void)
- [ ] Null/undefined checks explicit; no accidental undefined access

## Correctness & Logic
- [ ] Async/await used correctly; no race conditions
- [ ] No callback hell or unhandled promise rejections
- [ ] Database transactions consistent (rollback on failure)
- [ ] Edge cases handled (empty arrays, null values, timeouts)
- [ ] No off-by-one errors or logic inversions

## Dependencies & Packages
- [ ] Package versions pinned or reasonable ranges in package.json
- [ ] No unused dependencies (check with `pnpm prune`)
- [ ] Breaking changes in upgrades handled
- [ ] Licenses compatible with project

## Testing
- [ ] New logic has unit tests (mocked dependencies)
- [ ] Integration tests cover happy path and error cases
- [ ] Tests are deterministic (no race conditions, time-dependent flakes)
- [ ] Mocks/stubs are minimal and clear

## Code Quality
- [ ] ESLint passes; no `eslint-disable` without reason
- [ ] Prettier formatting applied
- [ ] No console.log in production code; use structured logging
- [ ] Function/variable names are clear and descriptive
- [ ] Comments explain WHY, not WHAT (code is self-documenting)

## Performance & Observability
- [ ] No N+1 queries (batch load if needed)
- [ ] Database indexes considered for new queries
- [ ] Timeouts set on external API calls
- [ ] Memory leaks unlikely (event listeners cleaned up, circular refs removed)
- [ ] Structured logging includes request IDs, user context, timing
- [ ] No PII or sensitive data in logs

## Git & Commit
- [ ] Commit message is clear and references issue if applicable
- [ ] Related changes grouped logically; no unrelated fixes mixed in
- [ ] No merge conflicts or rebase errors
