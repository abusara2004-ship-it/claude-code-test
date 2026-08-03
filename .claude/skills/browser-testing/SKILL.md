# Browser Testing Skill — Playwright + Claude in Chrome

Test frontend and API integration with both automated tests (CI) and interactive manual testing.

## Part 1: Playwright (Automated, CI-Ready)

### Setup

```bash
# Install Playwright and test runner
pnpm add -D @playwright/test @playwright/test-ui

# Create test directory
mkdir -p tests/e2e

# Generate config
npx playwright init tests/playwright.config.ts
```

### Configuration (`tests/playwright.config.ts`)

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000', // your dev server
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'pnpm dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
```

### Writing Tests

**Pattern: Arrange, Act, Assert**

```typescript
// tests/e2e/login.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Login Flow', () => {
  test('user can log in with valid credentials', async ({ page }) => {
    // Arrange
    await page.goto('/login');

    // Act
    await page.fill('input[name="email"]', 'user@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button:has-text("Sign In")');

    // Assert
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('h1')).toContainText('Welcome');
  });

  test('user sees error for invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'user@example.com');
    await page.fill('input[name="password"]', 'wrong');
    await page.click('button:has-text("Sign In")');

    await expect(page.locator('[role="alert"]')).toContainText('Invalid credentials');
  });
});
```

### Best Practices

1. **Use semantic locators** (role, label) instead of CSS selectors when possible
2. **Avoid hardcoded waits** — let Playwright wait for elements/navigation
3. **Test user flows**, not implementation details (don't test internal state)
4. **Keep tests isolated** — each test should be independent
5. **No production data** — use sandbox API, mock data, or test fixtures
6. **Accessibility as bonus** — using role locators catches a11y issues

### Running Tests

```bash
# Run all tests (headless)
pnpm playwright test

# Run with UI (interactive debugging)
pnpm playwright test --ui

# Run specific test file
pnpm playwright test tests/e2e/login.spec.ts

# Run in headed mode (see browser)
pnpm playwright test --headed
```

### CI Integration

Add to `.github/workflows/test.yml`:

```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: pnpm install
      - run: pnpm test           # unit tests
      - run: pnpm lint
      - run: pnpm type-check
      - run: pnpm playwright test # e2e tests
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

---

## Part 2: Claude in Chrome (Interactive Manual Testing)

### Setup

1. **Claude Desktop app** (Windows, Mac) — includes built-in browser integration
2. **Go to Settings** → **Integrations** → **Enable Browser Integration**
3. Or launch Claude Desktop and it will prompt first use

### When to Use

- **During development**: Quick feedback without writing tests
- **Feature exploration**: Test edge cases not covered by automated tests
- **Manual QA**: Test across browsers, devices, slow networks
- **Accessibility testing**: Verify screen reader behavior, keyboard nav

### Example Session

```
You: "Open http://localhost:3000/login and test the login flow. 
     Try valid credentials, invalid password, missing email, 
     and check error messages are clear."

Claude will:
1. Launch your browser
2. Navigate to the page
3. Try each scenario
4. Report what works/breaks
5. Screenshot failures
```

### Best Practices

- **Use test/staging data only** — never test with real user accounts
- **Test from fresh state** — clear cookies/cache between scenarios
- **Check mobile views** — resize browser to test responsive design
- **Test slow networks** — DevTools Throttling (3G, 4G)
- **Report findings** — Claude captures screenshots and logs

### Trade-offs

| Approach | Playwright | Claude in Chrome |
|----------|-----------|------------------|
| **Speed** | Fast (parallel) | Slower (manual) |
| **CI Ready** | Yes | No |
| **Real Browser** | Yes | Yes |
| **Writing Tests** | Required | Not needed |
| **Debugging** | HTML report | Visual + screenshots |
| **Coverage** | What you test | Exploratory |

---

## Test Data & Isolation

### Option 1: Fixtures (Recommended)
```typescript
// tests/fixtures/user.ts
export const testUser = {
  email: 'test-user-' + Date.now() + '@example.com',
  password: 'TestPassword123!',
};
```

### Option 2: Database Reset
Reset test DB before/after each test:
```typescript
test.beforeEach(async () => {
  await fetch('http://localhost:3000/api/test/reset', { method: 'POST' });
});
```

### Option 3: Mock API
Mock external APIs to avoid side effects:
```typescript
await page.route('**/api/payment/**', route => {
  route.abort();
});
```

---

## Troubleshooting

**Tests hang or timeout**
- Check if dev server is running (`pnpm dev`)
- Increase timeout: `test.setTimeout(60000)`
- Add verbose logging: `npx playwright test --debug`

**Tests flaky (pass/fail randomly)**
- Remove hardcoded `page.waitForTimeout(500)`
- Use `page.waitForSelector()` or `expect()` instead
- Ensure test DB is clean before each test

**Claude in Chrome shows blank page**
- Check browser console (F12) for JS errors
- Verify API is running (backend server up)
- Try hard refresh (Ctrl+Shift+R)

---

## Next Steps

1. Write one happy-path test (login, create item, etc.)
2. Run it locally: `pnpm playwright test --headed`
3. Debug with UI: `pnpm playwright test --ui`
4. Use Claude in Chrome for exploratory testing
5. Commit test file and reference it in code review
