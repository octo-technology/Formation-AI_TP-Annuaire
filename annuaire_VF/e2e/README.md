# E2E Testing with Playwright

This directory contains end-to-end tests for the Annuaire application using Playwright.

## Quick Start

```bash
# Run all E2E tests
npx playwright test

# Run tests in UI mode (interactive)
npx playwright test --ui

# Run specific test file
npx playwright test e2e/tests/main-flow.spec.ts

# Run in headed mode (see browser)
npx playwright test --headed

# Debug mode
npx playwright test --debug
```

## Directory Structure

```
e2e/
├── tests/           # Test specifications
│   ├── main-flow.spec.ts      # P1: Main user flow
│   ├── search-variants.spec.ts # P2: Search functionality
│   └── navigation.spec.ts     # P3: Navigation tests
├── pages/           # Page Object Model classes
│   ├── base.page.ts           # Base page class
│   ├── landing.page.ts        # Landing page
│   ├── search.page.ts         # Search page
│   └── detail.page.ts         # Detail page
└── fixtures/        # Test utilities and data
    ├── test-helpers.ts        # Shared test utilities
    └── test-data.types.ts     # TypeScript interfaces
```

## Writing Tests

Tests follow the Page Object Model (POM) pattern:

```typescript
import { test, expect } from '@playwright/test';
import { LandingPage } from '../pages/landing.page';

test('main user flow', async ({ page }) => {
  // Arrange
  const landingPage = new LandingPage(page);
  await landingPage.navigate();
  
  // Act
  const searchPage = await landingPage.clickCTA();
  await searchPage.typeQuery('jo');
  
  // Assert
  await searchPage.expectResults(3);
});
```

## Debugging

### View Test Report

```bash
npx playwright show-report
```

### View Trace File

```bash
npx playwright show-trace test-results/<test-name>/trace.zip
```

### Common Issues

**"Error: page.goto: net::ERR_CONNECTION_REFUSED"**
- Server not running. Playwright should auto-start via `webServer` config
- Check if ports 3001 and 5173 are available

**"Test timeout exceeded"**
- Test took longer than 30 seconds
- Check application performance
- Increase timeout if needed: `test.setTimeout(60000)`

**"Element not found"**
-Use Playwright Inspector: `npx playwright test --debug`
- Check selector using dev tools

## Best Practices

✅ **Do:**
- Use Page Object Model for reusability
- Wait for network responses before assertions
- Use accessible selectors (roles, labels)
- Keep tests independent (no shared state)
- Write descriptive test names

❌ **Don't:**
- Use hardcoded waits (`page.waitForTimeout()`)
- Use brittle CSS selectors
- Share state between tests
- Ignore flaky tests

## Configuration

See `playwright.config.ts` in repository root for:
- Browser settings
- Timeout configuration
- Screenshot/trace settings
- Server startup configuration

## CI/CD Integration

Tests run automatically in CI via GitHub Actions.
See `.github/workflows/e2e-tests.yml` for configuration.

## Documentation

For more details, see:
- [Quickstart Guide](../specs/003-e2e-main-flow/quickstart.md)
- [Test Contracts](../specs/003-e2e-main-flow/contracts/e2e-test-api.md)
- [Data Model](../specs/003-e2e-main-flow/data-model.md)
- [Playwright Docs](https://playwright.dev/docs/intro)
