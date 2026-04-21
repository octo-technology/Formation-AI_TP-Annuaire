# Phase 0: Research - Playwright E2E Testing Best Practices

**Date**: March 19, 2026  
**Feature**: E2E Test Coverage for Main User Flow  
**Purpose**: Document technical decisions and best practices for Playwright implementation

## 1. Playwright Setup & Configuration

### Decision: Use Playwright with TypeScript at repository root

**Rationale**:
- Playwright is the industry-standard E2E testing framework (maintained by Microsoft)
- Native TypeScript support with excellent type safety
- Multi-browser support (Chromium, Firefox, WebKit) built-in
- Better performance than Selenium (uses browser DevTools Protocol directly)
- Root-level placement aligns with Playwright conventions for full-stack apps

**Configuration Approach**:
```typescript
// playwright.config.ts
export default defineConfig({
  testDir: './e2e/tests',
  timeout: 30000, // 30s max per test
  fullyParallel: false, // Run serially to avoid port conflicts
  retries: 0, // No retries - tests must be deterministic
  workers: 1, // Single worker to prevent race conditions
  use: {
    baseURL: 'http://localhost:5173', // Vite dev server
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'npm run dev', // Start both frontend and backend
    url: 'http://localhost:5173',
    reuseExistingServer: true,
  },
});
```

**Alternatives Considered**:
- ❌ Cypress: Limited browser support, slower, custom syntax
- ❌ Selenium: Outdated, slower, more complex setup
- ❌ Puppeteer: Chromium-only, more low-level API

**Recommendation**: Install `@playwright/test` as dev dependency at root level

---

## 2. Page Object Model Pattern

### Decision: Implement Page Object Model (POM) for maintainability

**Rationale**:
- Separates test logic from UI locators
- Reduces duplication when UI changes require updates
- Makes tests more readable (actions described in domain language)
- Encapsulates waiting logic in page methods

**Pattern Structure**:
```typescript
// e2e/pages/base.page.ts
export class BasePage {
  constructor(protected page: Page) {}
  
  async waitForLoad() {
    await this.page.waitForLoadState('domcontentloaded');
  }
}

// e2e/pages/landing.page.ts
export class LandingPage extends BasePage {
  // Locators as getters for lazy evaluation
  get heroImage() { return this.page.getByRole('img', { name: 'Annuaire Landing' }); }
  get ctaButton() { return this.page.getByRole('button', { name: /accéder à l'annuaire/i }); }
  
  // Actions return new page objects for fluent interface
  async navigate() {
    await this.page.goto('/');
    await this.waitForLoad();
  }
  
  async clickCTA() {
    await this.ctaButton.click();
    return new SearchPage(this.page);
  }
}
```

**Selector Strategy**:
1. **Prefer**: Accessible selectors (`getByRole`, `getByLabel`, `getByText`)
2. **Fallback**: Test IDs (`data-testid` attributes) for elements without clear roles
3. **Avoid**: CSS selectors (brittle, coupled to implementation)

**Alternatives Considered**:
- ❌ Inline selectors in tests: Hard to maintain, duplicated code
- ❌ Test IDs only: Less accessible, requires modifying production code
- ✅ Hybrid: Roles first, test IDs when needed (chosen approach)

---

## 3. Test Data Management

### Decision: Use existing people.json as read-only test data

**Rationale**:
- Test data already exists and is stable
- Read-only access prevents test pollution (tests don't modify data)
- Tests verify real application behavior with actual data
- No need for complex fixtures or database seeding
- Deterministic results (same data every run)

**Test Data Approach**:
- Backend serves `people.json` in both dev and test modes
- Tests assert against known data (e.g., "first person has name 'John Doe'")
- No test should create, update, or delete data
- If mutable data needed later, use separate test database

**Verification Strategy**:
```typescript
// Tests verify expected data structure, not exact values
await expect(detailView.personName).toBeVisible();
await expect(detailView.personEmail).toMatch(/@/); // Has email format
// NOT: await expect(detailView.personName).toBe('John Doe'); // Too brittle
```

**Alternatives Considered**:
- ❌ Mock API responses: Doesn't test real integration
- ❌ Generate test data dynamically: Adds complexity, potential for flakiness
- ❌ Separate test database: Overkill for read-only operations
- ✅ Use existing people.json (chosen)

---

## 4. Application Lifecycle Management

### Decision: Use Playwright's webServer config to auto-start application

**Rationale**:
- Playwright can automatically start and stop the dev servers
- `webServer.command` launches both frontend and backend (via existing start script)
- `reuseExistingServer: true` allows manual dev mode (don't restart if already running)
- No need for separate test scripts or manual server management

**Implementation**:
```typescript
// playwright.config.ts
webServer: {
  command: './start-dev.sh', // Existing script starts both servers
  url: 'http://localhost:5173', // Frontend URL to wait for
  timeout: 120000, // 2 minutes max startup time
  reuseExistingServer: !process.env.CI, // Force restart in CI
}
```

**Process Flow**:
1. Run `npx playwright test`
2. Playwright checks if `localhost:5173` is responding
3. If not, runs `./start-dev.sh` and waits for URL to respond
4. Runs tests
5. Keeps servers running after tests (for local dev)

**Alternatives Considered**:
- ❌ Manual server management: Error-prone, requires coordination
- ❌ Test-specific server scripts: Duplicates existing dev infrastructure
- ❌ Docker containers: Overkill, slower, adds complexity
- ✅ Use existing dev servers via Playwright config (chosen)

---

## 5. Avoiding Flaky Tests

### Decision: Use Playwright's auto-waiting + explicit waits for network

**Rationale**:
- Playwright auto-waits for elements to be actionable (visible, enabled, stable)
- Most flakiness comes from network timing and async state updates
- Explicit waits for network requests ensure data is loaded before assertions

**Anti-Flakiness Patterns**:

**1. Wait for Network Responses**:
```typescript
// BAD: Race condition if data loads slowly
await searchPage.typeQuery('jo');
await expect(searchPage.firstResult).toBeVisible(); // Flaky!

// GOOD: Wait for API response
const responsePromise = page.waitForResponse(resp => 
  resp.url().includes('/api/people') && resp.status() === 200
);
await searchPage.typeQuery('jo');
await responsePromise;
await expect(searchPage.firstResult).toBeVisible(); // Reliable
```

**2. Use Built-in Assertions with Timeout**:
```typescript
// Built-in retry logic (5s default)
await expect(element).toBeVisible();
await expect(element).toHaveText('Expected');
```

**3. Avoid Hard Waits**:
```typescript
// BAD: Arbitrary timeout
await page.waitForTimeout(2000); // Flaky! Too short or too long

// GOOD: Wait for specific condition
await page.waitForLoadState('networkidle');
await page.waitForSelector('[data-testid="results"]');
```

**4. Clean State Between Tests**:
```typescript
test.beforeEach(async ({ page }) => {
  // Each test gets fresh navigation
  await page.goto('/');
});
```

**Common Flaky Test Causes**:
- ❌ Race conditions with async data loading → Fix: Wait for network responses
- ❌ Animation/transitions not complete → Fix: Use `waitForLoadState('networkidle')`
- ❌ Shared state between tests → Fix: Independent navigation in beforeEach
- ❌ Timeouts too short → Fix: Use Playwright's auto-retry assertions

---

## 6. CI/CD Integration

### Decision: Use GitHub Actions with Playwright's official action

**Rationale**:
- Playwright provides official GitHub Action with browser caching
- Automatically installs browsers and dependencies
- Supports trace/screenshot artifacts on failure
- Fast execution with cached browsers

**GitHub Actions Configuration**:
```yaml
name: E2E Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      
      - name: Install dependencies
        run: npm ci
      
      - name: Install Playwright browsers
        run: npx playwright install --with-deps chromium
      
      - name: Run E2E tests
        run: npx playwright test
      
      - name: Upload test results
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report/
```

**CI-Specific Considerations**:
- Use `chromium` only in CI (faster, Linux-optimized)
- Set `CI=true` environment variable (disables color output)
- Upload traces/screenshots as artifacts on failure
- Consider using Playwright's built-in reporter for CI

**Alternatives Considered**:
- ❌ Manual browser installation: Slow, error-prone
- ❌ Docker-based CI: Slower, additional complexity
- ✅ Official Playwright GitHub Action (chosen)

---

## Summary of Decisions

| Aspect | Decision | Key Benefit |
|--------|----------|-------------|
| Framework | Playwright Test | Industry standard, multi-browser, fast |
| Architecture | Page Object Model | Maintainable, readable, DRY |
| Test Data | Use existing people.json | Simple, deterministic, no mocking |
| App Lifecycle | webServer config in Playwright | Automatic, reuses dev infrastructure |
| Flakiness Prevention | Auto-waiting + network waits | Reliable, deterministic tests |
| CI/CD | GitHub Actions + official action | Fast, cached browsers, artifact support |

## Next Steps (Phase 1)

With research complete, Phase 1 will create:
1. **data-model.md**: Test data model and Page Object structure
2. **contracts/e2e-test-api.md**: Contract for E2E test execution
3. **quickstart.md**: How to install, run, and debug E2E tests
4. Update agent context with Playwright technology
