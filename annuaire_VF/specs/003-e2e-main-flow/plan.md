# Implementation Plan: Automated End-to-End Test Coverage for Main User Flow

**Branch**: `003-e2e-main-flow` | **Date**: March 19, 2026 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/003-e2e-main-flow/spec.md`

## Summary

Implement automated end-to-end testing for the main user flow: landing page → button click → search (2 chars) → result selection → detail view. Each step must be independently verified to catch regressions and ensure deployment confidence. Tests should execute in under 30 seconds with reliable, non-flaky results.

## Technical Context

**Language/Version**: TypeScript 5.3 (Node.js 20+)  
**Primary Dependencies**: Playwright (for E2E browser automation), React 18.2, Express 4.18  
**Storage**: JSON file (people.json) - read-only for tests  
**Testing**: 
  - Existing: Vitest (unit/integration tests)
  - New: Playwright Test (E2E browser tests)  
**Target Platform**: Web application (Chrome, Firefox, Safari via Playwright)  
**Project Type**: Web application (frontend: React SPA, backend: Express REST API)  
**Performance Goals**: E2E test suite completes in <30 seconds, each step verified in <5 seconds  
**Constraints**: 
  - Tests must run in CI/CD environment (headless mode)
  - Tests must be deterministic (no flaky tests)
  - Tests must start/stop application automatically  
**Scale/Scope**: 
  - 1 primary test file covering main flow
  - 5 verification checkpoints per spec
  - Additional test files for search variants and navigation (P2/P3)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Initial Check (Before Phase 0)**: ✅ Passed

**Principle I - Test-First Development**:
- [x] Testing strategy identified: Playwright Test framework for E2E automation
- [x] Test-writing approach: Write E2E tests first (following TDD), implement test infrastructure, then verify against running app

**Principle II - Code Quality**:
- [x] Code quality tools specified: Use existing TypeScript/ESLint configuration
- [x] Review process defined: Standard PR review process applies

**Principle III - Data Integrity**:
- [x] Data validation requirements: Tests verify data displays correctly but don't modify data
- [x] Database constraints: N/A (read-only test data from people.json)
- [x] Privacy/security: No PII handling - tests use mock data only

**Principle IV - User Experience**:
- [x] User needs clearly articulated: QA team needs reliable automated verification of main user flow
- [x] Performance targets defined: Test execution <30s total, verification steps <5s each
- [x] Accessibility requirements: Tests should use accessible selectors (roles, labels) where possible

**Principle V - Simplicity**:
- [x] Solution approach is simplest: Use Playwright (industry standard for E2E), avoid custom frameworks
- [x] New dependencies justified: Playwright is the recommended tool for E2E browser testing
- [x] Feature scope well-defined: Focus on main flow (P1) first, additional coverage (P2/P3) as separate test files

**Post-Design Re-evaluation (After Phase 1)**: ✅ All gates still passed

**Changes After Design**:
- ✅ Page Object Model adds structure but maintains simplicity (standard pattern)
- ✅ Auto-waiting pattern reduces complexity (no manual timeouts)
- ✅ Use of existing dev infrastructure (no separate test servers)
- ✅ No additional quality concerns introduced

**Final Assessment**: ✅ Constitution fully satisfied. Ready for task generation.

## Project Structure

### Documentation (this feature)

```text
specs/003-e2e-main-flow/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (Playwright setup, best practices)
├── data-model.md        # Phase 1 output (Test data model, page object model)
├── quickstart.md        # Phase 1 output (How to run E2E tests)
├── contracts/           # Phase 1 output (Test contracts)
│   └── e2e-test-api.md  # Contract for E2E test execution
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
# Web application structure
backend/
├── src/
│   ├── models/
│   ├── services/
│   ├── routes/
│   └── server.ts
└── tests/
    ├── unit/
    └── integration/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/
    ├── components/
    ├── utils/
    └── setup.ts

# NEW: E2E tests (root level)
e2e/                           # NEW DIRECTORY
├── tests/
│   ├── main-flow.spec.ts      # P1: Main user flow test
│   ├── search-variants.spec.ts # P2: Search functionality tests
│   └── navigation.spec.ts     # P3: Navigation tests
├── pages/                      # Page Object Model
│   ├── landing.page.ts
│   ├── search.page.ts
│   └── detail.page.ts
├── fixtures/
│   └── test-helpers.ts         # Shared fixtures
├── playwright.config.ts        # Playwright configuration
└── README.md                   # E2E test documentation

# Configuration files (root)
package.json                    # Add Playwright dependency
```

**Structure Decision**: E2E tests are placed at repository root level (separate from frontend/backend unit tests) because:
1. E2E tests exercise both frontend and backend as integrated system
2. E2E tests have different execution model (start services, use browser)
3. Separation prevents mixing unit test dependencies with E2E test dependencies
4. Standard Playwright convention for full-stack applications

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations. All constitution principles are satisfied:
- Test-first approach maintained
- Using industry-standard tools (Playwright)
- Simplest solution that meets requirements
- No unnecessary dependencies or complexity
