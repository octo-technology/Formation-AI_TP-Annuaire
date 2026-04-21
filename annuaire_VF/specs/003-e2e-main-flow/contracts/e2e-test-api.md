# E2E Test Execution Contract

**Feature**: E2E Test Coverage for Main User Flow  
**Version**: 1.0  
**Date**: March 19, 2026  
**Purpose**: Define the contract for running, verifying, and reporting E2E test results

## Overview

This contract defines how E2E tests are executed, what inputs they require, what outputs they produce, and what guarantees they provide. This contract is used by:
- Developers running tests locally
- CI/CD pipelines executing automated tests
- QA engineers verifying test coverage
- Documentation systems generating test reports

---

## Execution Contract

### Command Interface

```bash
# Run all E2E tests
npx playwright test

# Run specific test file
npx playwright test e2e/tests/main-flow.spec.ts

# Run in UI mode (interactive debugging)
npx playwright test --ui

# Run in headed mode (see browser)
npx playwright test --headed

# Run with specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox

# Generate and show HTML report
npx playwright show-report
```

### Prerequisites

**Before running tests**:
1. Dependencies installed: `npm install`
2. Playwright browsers installed: `npx playwright install`
3. Ports available: 3001 (backend), 5173 (frontend)
4. Test data present: `backend/src/data/people.json` exists

**Environment**:
- Node.js 20+ installed
- Minimum 2GB free RAM
- Network access (for downloading browsers on first run)

### Automatic Setup

Tests will automatically:
- Start backend server on port 3001
- Start frontend dev server on port 5173
- Wait for both servers to be ready (max 2 minutes)
- Execute tests against running servers
- Keep servers running after tests complete (local dev)

---

## Input Contract

### Required Configuration

**playwright.config.ts**:
```typescript
{
  testDir: './e2e/tests',
  timeout: 30000,              // 30s per test
  use: {
    baseURL: 'http://localhost:5173',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: './start-dev.sh',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
  }
}
```

### Test Data Requirements

**backend/src/data/people.json**:
- Must be valid JSON array
- Each person must have `id`, `name`, `email`
- Minimum 1 person required for tests to pass
- Data is read-only (tests do not modify)

**Example**:
```json
[
  {
    "id": "1",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "department": "Engineering"
  }
]
```

---

## Output Contract

### Exit Codes

- `0`: All tests passed
- `1`: One or more tests failed
- `2`: Test execution error (setup failure, timeout, etc.)

### Test Results

**Console Output** (default reporter):
```
Running 3 tests using 1 worker

  ✓ e2e/tests/main-flow.spec.ts:5:3 › Main flow: landing to detail (8s)
  ✓ e2e/tests/search-variants.spec.ts:5:3 › Search with 2 characters (3s)
  ✗ e2e/tests/navigation.spec.ts:5:3 › Back navigation preserves state (5s)

  1 failed
    e2e/tests/navigation.spec.ts:5:3 › Back navigation preserves state

  2 passed (16s)
```

**HTML Report** (generated on failure):
- Location: `playwright-report/index.html`
- Contents: Test results, screenshots, traces, step-by-step logs
- Open with: `npx playwright show-report`

### Artifacts

**On Test Failure**:
- Screenshot: `test-results/<test-name>/screenshot.png`
- Trace file: `test-results/<test-name>/trace.zip`
- Video: `test-results/<test-name>/video.webm` (if enabled)

**Trace File Contents**:
- Complete DOM snapshots
- Network requests/responses
- Console logs
- Source code with stack traces
- Timeline of actions

---

## Performance Guarantees

### Timing Constraints

| Metric | Target | Maximum |
|--------|--------|---------|
| Single test execution | <10s | 30s |
| Full test suite (P1-P3) | <30s | 60s |
| Application startup | <30s | 120s |
| Page transition | <2s | 5s |
| Search result display | <500ms | 2s |

### Resource Usage

- **Memory**: <500MB per browser instance
- **CPU**: Tests run sequentially (1 worker) to avoid resource contention
- **Disk**: <100MB for traces/screenshots (cleaned up after report generation)

---

## Reliability Guarantees

### Determinism

✅ **Guaranteed**:
- Same test data produces same results
- Tests are independent (no shared state)
- Tests can run in any order
- Tests can run multiple times consecutively

❌ **Not Guaranteed**:
- Exact timing (depends on system load)
- Pixel-perfect screenshots (browser rendering differences)

### Flakiness Prevention

Tests must follow these rules:
- Use Playwright's auto-waiting (no `setTimeout`)
- Wait for network responses before assertions
- Use accessible selectors (roles, labels)
- Clean state in `beforeEach` hooks
- No hardcoded delays

**Flaky Test = Failing Test**: If a test is flaky, it should be fixed or disabled, not retried.

---

## Error Reporting Contract

### Test Failure Format

```
Error: expect(locator).toBeVisible()

Expected: visible
Received: hidden

Locator: getByRole('button', { name: 'Submit' })

Call log:
  - page.goto('http://localhost:5173/')
  - locator.click()
  - expect.toBeVisible()

    at SearchPage.expectButtonVisible (e2e/pages/search.page.ts:45:32)
    at tests/main-flow.spec.ts:18:5
```

**Includes**:
- Expected vs actual state
- Locator that failed
- Full action sequence leading to failure
- Source file and line number
- Screenshot of failure state

### Debug Information

**Trace File** (view with `npx playwright show-report`):
- Visual timeline of all actions
- Network tab showing API calls
- Console logs from browser
- DOM snapshots at each step
- Screenshots at each step

---

## CI/CD Integration Contract

### GitHub Actions Example

```yaml
- name: Run E2E tests
  run: npx playwright test
  
- name: Upload test results
  if: always()
  uses: actions/upload-artifact@v4
  with:
    name: playwright-report
    path: playwright-report/
    retention-days: 30
```

### CI Environment Variables

```bash
CI=true                    # Disables color output
PLAYWRIGHT_BROWSERS_PATH=0 # Uses local browser cache
```

### CI Artifacts

After test run, upload:
- `playwright-report/` - HTML report
- `test-results/` - Screenshots and traces

---

## Maintenance Contract

### Breaking Changes

Changes that require test updates:
- UI element selectors change (text, roles, IDs)
- Flow changes (new steps, removed steps)
- Data format changes (new required fields)
- URL structure changes

### Non-Breaking Changes

Changes that do NOT require test updates:
- CSS styling changes
- Internal component refactoring
- Performance optimizations
- Backend implementation details (if API remains same)

### Test Health Monitoring

Tests should be reviewed if:
- Execution time increases >50%
- Failure rate increases >1% (excluding intentional failures)
- Maintenance frequency increases (>1 update per week)

---

## Success Criteria

A test run is considered **successful** when:
- ✅ All tests pass (exit code 0)
- ✅ Execution completes within timeout (60s max)
- ✅ No errors or warnings in logs
- ✅ All assertions pass
- ✅ Application servers start successfully

A test run is considered **failed** when:
- ❌ Any test fails (assertion failure)
- ❌ Timeout exceeded
- ❌ Application fails to start
- ❌ Network errors prevent test execution

---

## Contract Version History

- **v1.0** (2026-03-19): Initial contract definition
  - Basic execution interface
  - Performance guarantees
  - Artifact generation
  - CI/CD integration
