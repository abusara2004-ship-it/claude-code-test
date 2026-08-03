# Safe Refactoring Skill — Node.js Backend

Use this Skill to refactor backend code with confidence. It enforces small, reversible changes and continuous verification.

## Pre-refactoring Checklist

Before any refactoring:
1. State the refactoring goal (e.g., "Extract database logic into a repository layer")
2. State what is NOT changing (business logic, API contracts, data models)
3. Run baseline checks:
   ```bash
   pnpm test
   pnpm lint
   pnpm type-check
   ```
   All must pass. If tests fail, fix them first or stash work.

## Refactoring Process

1. **Scope**: Pick one small, focused change (rename, extract function, reorganize imports, etc.)
2. **Edit**: Make the change
3. **Verify**: Run checks immediately
   ```bash
   pnpm lint
   pnpm type-check
   pnpm test
   ```
4. **Commit**: If all pass, commit with a clear message
5. **Repeat**: Pick the next small change; do not batch large rewrites

## Non-Goals

Do NOT use this Skill for:
- Architecture rewrites (move to separate agent/planning session)
- Dependency upgrades (use package manager, follow changelogs)
- New features (use feature development workflow)
- Performance optimization (requires profiling first)

## Trade-offs

- **Slow but safe**: One change at a time is slower than bulk editing, but catches errors early
- **Reversible**: Each commit can be undone independently if a refactor breaks something
- **Type-safe**: TypeScript catches many issues; linting catches style drift

## Example: Rename a function

```
Goal: Rename getUserById → findUserById to match repository pattern
Non-goals: Change function signature, move to different file, update business logic

1. Identify usages:
   pnpm grep "getUserById" src/

2. Rename in definition:
   src/repository/user.ts: getUserById → findUserById

3. Verify:
   pnpm type-check   # catches missed imports, type errors
   pnpm lint         # catches any style issues
   pnpm test         # ensure tests still pass

4. Commit:
   git add src/repository/user.ts
   git commit -m "Refactor: rename getUserById to findUserById (repository pattern)"

5. Update usages incrementally (one file at a time):
   src/service/userService.ts: update call to findUserById
   (type-check, lint, test)
   (commit)

   src/api/userController.ts: update call to findUserById
   (type-check, lint, test)
   (commit)
```

## Rollback

If verification fails at any step:
1. Undo the current change: `git checkout -- <file>`
2. Diagnose the issue
3. Either fix it or abandon this refactoring step and try a different approach

## After Refactoring

Report:
- What changed (functions moved, renamed, extracted, deleted)
- What stayed the same (public APIs, data contracts, test coverage)
- All verification checks passed
- Any breaking changes and how they were handled
