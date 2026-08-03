# Claude Code Project Configuration

## Project Facts

**Stack:** Node.js backend + occasional frontend (TypeScript, pnpm)  
**Surface:** Claude Desktop app (Windows 11)  
**Scope:** User-level defaults + project-level overrides  
**External integrations:** GitHub (PRs, CI), Figma (design-to-code)

## Commands

```bash
# Install dependencies
pnpm install

# Development
pnpm dev          # Start dev server (backend)

# Testing
pnpm test         # Unit & integration tests
pnpm test:watch   # Watch mode
pnpm playwright test   # E2E tests (requires browser-testing setup)
pnpm playwright test --ui  # Interactive test UI

# Code quality
pnpm lint         # ESLint
pnpm type-check   # TypeScript
pnpm format       # Prettier (auto-fix)

# Review before commit
/code-review      # Built-in skill for code review

# Refactoring
/safe-refactor    # Use this skill for safe, reversible refactoring

# Frontend
/frontend-design  # Use this skill for component implementation
```

## Architecture

- **Backend:** Node.js/Express (or your framework) with TypeScript
- **Frontend:** React or Vue (optional, occasional work)
- **Testing:** Unit (Jest/Vitest) + E2E (Playwright)
- **Code quality:** ESLint + Prettier + TypeScript strict mode

## Security Boundaries

**Never commit:**
- `.env.local` (API keys, credentials)
- `*.key`, `*.pem` (private keys)
- `secrets.json` (internal credentials)

**Always validate at boundaries:**
- HTTP endpoints (input validation, authentication)
- Database queries (parameterized, no SQL injection)
- External API calls (authentication, rate limits, timeouts)

**Logging:**
- Use structured logging (bunyan, pino, winston)
- Do not log PII, API keys, passwords
- Include request IDs for tracing

## Testing Requirements

- **Unit tests:** Core business logic (repositories, services)
- **Integration tests:** Database + API interactions
- **E2E tests:** Critical user flows (login, create, update)
- **Coverage target:** 70%+ for new code

Before committing:
```bash
pnpm test
pnpm lint
pnpm type-check
```

## Definition of Done

A change is complete when:

1. **Code review passed** (run `/code-review` before pushing)
2. **All tests pass** locally and in CI
3. **Types pass** (TypeScript strict mode)
4. **Linting passes** (ESLint + Prettier)
5. **No secrets** in code (use `.env.local`)
6. **Documentation** updated if APIs changed
7. **Commit message** is clear and references issue if applicable
8. **PR description** explains WHY, not just WHAT

## Available Skills

- `/code-review` — Review changes for correctness and security
- `/safe-refactor` — Refactor with small, reversible steps
- `/frontend-design` — Implement components from design intent
- `/browser-testing` — Set up Playwright or test with Claude in Chrome
- `/mcp-builder` — Create MCP server for custom API integrations (future)

## When to Ask for Help

- Architecture decisions → Use Plan agent
- Large-scale refactoring → Propose plan first
- Security questions → Always confirm approach
- Performance issues → Profile first, optimize second

---

**Last updated:** 2026-08-03  
**Branch:** `claude/code-enablement-setup-x5lewh`
