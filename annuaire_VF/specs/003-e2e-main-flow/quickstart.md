# E2E Test Quickstart Guide

**Feature**: E2E Test Coverage for Main User Flow  
**Audience**: Developers, QA Engineers  
**Time to First Test**: 5 minutes  
**Last Updated**: March 19, 2026

## Prerequisites

Before running E2E tests, ensure you have:
- ✅ Node.js 20+ installed
- ✅ Project dependencies installed (`npm install` in root)
- ✅ Ports 3001 and 5173 available

## Quick Start (60 seconds)

### 1. Install Playwright

From the repository root:

```bash
# Install Playwright and browsers
npm install -D @playwright/test
npx playwright install chromium

# Verify installation
npx playwright --version
```

Expected output: `Version 1.x.x`

### 2. Run Your First Test

```bash
# Run all E2E tests
npx playwright test

# First run will:
# - Start backend server (port 3001)
# - Start frontend server (port 5173)
# - Wait for servers to be ready
# - Execute tests
# - Show results
```

Expected output:
```
Running 1 test using 1 worker

  ✓ e2e/tests/main-flow.spec.ts:10:3 › Main user flow verification (8.5s)

  1 passed (9s)
```

### 3. View Test Results

```bash
# Open HTML report (if tests failed)
npx playwright show-report
```

**That's it!** You've run your first E2E test. 🎉

---

## Running Tests

### Basic Commands

```bash
# Run all tests (headless)
npx playwright test

# Run specific test file
npx playwright test e2e/tests/main-flow.spec.ts

# Run tests matching pattern
npx playwright test search

# Run in headed mode (see browser)
npx playwright test --headed

# Run in debug mode (step through)
npx playwright test --debug
```

### Interactive Mode (Recommended for Development)

```bash
# Open Playwright UI
npx playwright test --ui
```

The UI mode provides:
- ✨ Visual test runner
- 🔍 Time-travel debugging
- 📸 Screenshot comparison
- 🎬 Watch mode (auto-rerun on changes)

### Browser Selection

```bash
# Run on Chromium (default)
npx playwright test --project=chromium

# Run on Firefox
npx playwright test --project=firefox

# Run on all configured browsers
npx playwright test --project=all
```

---

## Writing Your First Test

### Test Structure

Create a new test file: `e2e/tests/example.spec.ts`

```typescript
import { test, expect } from '@playwright/test';
import { LandingPage } from '../pages/landing.page';

test.describe('Example Test Suite', () => {
  
  test('should navigate to search page', async ({ page }) => {
    // Arrange: Create page object
    const landingPage = new LandingPage(page);
    
    // Act: Perform actions
    await landingPage.navigate();
    const searchPage = await landingPage.clickCTA();
    
    // Assert: Verify outcome
    await searchPage.expectSearchInputVisible();
  });
  
});
```

### Using Page Objects

Page objects encapsulate UI interactions:

```typescript
// Good: Use page objects
const landingPage = new LandingPage(page);
await landingPage.clickCTA();

// Avoid: Direct selectors in tests
await page.getByRole('button', { name: 'Submit' }).click();
```

### Waiting for Network

For tests involving API calls:

```typescript
// Wait for API response before assertions
const responsePromise = page.waitForResponse(
  resp => resp.url().includes('/api/people')
);

await searchPage.typeQuery('jo');
await responsePromise; // Ensures data is loaded

await expect(searchPage.firstResult).toBeVisible();
```

---

## Debugging Tests

### Method 1: UI Mode (Easiest)

```bash
npx playwright test --ui
```

- Set breakpoints
- Step through test execution
- Inspect DOM at each step
- View network requests

### Method 2: Debug Mode

```bash
npx playwright test --debug
```

- Opens Playwright Inspector
- Pause execution with `await page.pause()`
- Step through actions
- Pick selectors interactively

### Method 3: Headed Mode + Slow Motion

```bash
npx playwright test --headed --slow-mo=1000
```

- See browser interactions
- Slow down actions (1000ms delay)
- Useful for understanding test flow

### Method 4: Screenshots & Traces

Automatic on test failure:
- Screenshot: `test-results/<test-name>/screenshot.png`
- Trace: `test-results/<test-name>/trace.zip`

View trace:
```bash
npx playwright show-trace test-results/<test-name>/trace.zip
```

---

## Troubleshooting

### Problem: "Error: page.goto: net::ERR_CONNECTION_REFUSED"

**Cause**: Application servers not running.

**Solution**:
1. Check if ports are available: `lsof -i :3001 -i :5173`
2. Stop conflicting processes
3. Ensure `webServer` config in playwright.config.ts is correct
4. Manually start servers: `./start-dev.sh`

### Problem: "Test timeout exceeded"

**Cause**: Test took longer than 30 seconds.

**Solution**:
1. Check if application is responding slowly
2. Increase timeout for specific test:
   ```typescript
   test('slow test', async ({ page }) => {
     test.setTimeout(60000); // 60 seconds
     // ... test code
   });
   ```
3. Optimize test (avoid unnecessary waits)

### Problem: "Element not found"

**Cause**: Selector doesn't match any element.

**Solution**:
1. Use Playwright Inspector to find correct selector:
   ```bash
   npx playwright test --debug
   ```
2. Check if element is in shadow DOM or iframe
3. Add explicit wait:
   ```typescript
   await page.waitForSelector('[data-testid="my-element"]');
   ```

### Problem: "Flaky test (pass/fail inconsistently)"

**Cause**: Race condition with async operations.

**Solution**:
1. Wait for network responses:
   ```typescript
   await page.waitForResponse(url => url.includes('/api/'));
   ```
2. Use Playwright's auto-waiting assertions:
   ```typescript
   await expect(element).toBeVisible(); // Retries for 5s
   ```
3. Avoid `page.waitForTimeout()` - use condition-based waits

---

## Best Practices

### ✅ Do

- Use Page Object Model for maintainability
- Wait for network responses before assertions
- Use accessible selectors (roles, labels)
- Keep tests independent (no shared state)
- Write descriptive test names
- Clean up state in `beforeEach`

### ❌ Don't

- Use hardcoded waits (`waitForTimeout`)
- Use brittle CSS selectors (`.class > div:nth-child(2)`)
- Share state between tests
- Make tests depend on execution order
- Ignore flaky tests (fix or disable them)

---

## Project Structure

```
annuaire/
├── e2e/                          # E2E test directory
│   ├── tests/                    # Test files
│   │   ├── main-flow.spec.ts     # P1: Main flow test
│   │   ├── search-variants.spec.ts # P2: Search tests
│   │   └── navigation.spec.ts    # P3: Navigation tests
│   ├── pages/                    # Page Object Model
│   │   ├── base.page.ts          # Base class
│   │   ├── landing.page.ts       # Landing page object
│   │   ├── search.page.ts        # Search page object
│   │   └── detail.page.ts        # Detail page object
│   ├── fixtures/                 # Test fixtures
│   │   └── test-helpers.ts       # Shared utilities
│   └── README.md                 # E2E documentation
├── playwright.config.ts          # Playwright configuration
├── playwright-report/            # Generated HTML reports
└── test-results/                 # Screenshots, traces
```

---

## Configuration

### playwright.config.ts (Key Settings)

```typescript
export default defineConfig({
  testDir: './e2e/tests',
  timeout: 30000,                 // 30s per test
  fullyParallel: false,           // Run serially
  retries: 0,                     // No retries (tests must be deterministic)
  workers: 1,                     // Single worker
  
  use: {
    baseURL: 'http://localhost:5173',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  
  webServer: {
    command: './start-dev.sh',    // Start both servers
    url: 'http://localhost:5173',
    reuseExistingServer: true,    // Don't restart if running
    timeout: 120000,              // 2 min max startup
  },
});
```

---

## CI/CD Integration

### GitHub Actions

Add to `.github/workflows/e2e-tests.yml`:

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
      
      - name: Install Playwright
        run: npx playwright install --with-deps chromium
      
      - name: Run E2E tests
        run: npx playwright test
      
      - name: Upload report
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report/
```

---

## Next Steps

1. **Run the main flow test**: `npx playwright test e2e/tests/main-flow.spec.ts`
2. **Explore UI mode**: `npx playwright test --ui`
3. **Read the contracts**: See `contracts/e2e-test-api.md` for execution guarantees
4. **Study page objects**: Review `e2e/pages/*.page.ts` for patterns
5. **Write your own test**: Follow the structure in existing tests

---

## Resources

- **Playwright Docs**: https://playwright.dev/docs/intro
- **Page Object Model**: See `specs/003-e2e-main-flow/data-model.md`
- **Test Contracts**: See `specs/003-e2e-main-flow/contracts/e2e-test-api.md`
- **Research**: See `specs/003-e2e-main-flow/research.md` for design decisions

---

## Support

**Common Issues**: See Troubleshooting section above

**Questions**: Check the [research document](research.md) for architectural decisions

**Updates**: This guide is versioned with the feature. Last updated: March 19, 2026
