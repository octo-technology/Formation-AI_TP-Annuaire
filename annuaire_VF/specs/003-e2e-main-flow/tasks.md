---
description: "Implementation tasks for E2E Test Coverage for Main User Flow"
---

# Tasks: Automated End-to-End Test Coverage for Main User Flow

**Feature Branch**: `003-e2e-main-flow`  
**Input**: Design documents from `specs/003-e2e-main-flow/`  
**Prerequisites**: ✅ plan.md, ✅ spec.md, ✅ research.md, ✅ data-model.md, ✅ contracts/e2e-test-api.md

**Tests**: This is a QA feature - all tasks create tests  
**Organization**: Tasks grouped by user story (US1: Main flow, US2: Search variants, US3: Navigation)

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

This is a web application with `backend/` and `frontend/` directories. E2E tests are at repository root in `e2e/` directory.

---

## Phase 1: Setup (Test Infrastructure)

**Purpose**: Install Playwright and create directory structure for E2E tests

- [X] T001 Install Playwright Test dependency at repository root: `npm install -D @playwright/test`
- [X] T002 Install Playwright browsers: `npx playwright install chromium firefox`
- [X] T003 Create E2E test directory structure: `e2e/tests/`, `e2e/pages/`, `e2e/fixtures/`
- [X] T004 Create Playwright configuration file: `playwright.config.ts` at repository root
- [X] T005 Create E2E README documentation: `e2e/README.md`
- [X] T006 Update root package.json with E2E test scripts: `test:e2e`, `test:e2e:ui`, `test:e2e:debug`

---

## Phase 2: Foundational (Page Object Model Base Classes)

**Purpose**: Core Page Object Model infrastructure that ALL test files depend on

**⚠️ CRITICAL**: No user story test can be written until this phase is complete

- [X] T007 [P] Create BasePage abstract class in `e2e/pages/base.page.ts` with common methods (waitForLoad, isLoaded, expectToBeVisible)
- [X] T008 [P] Create test fixtures file in `e2e/fixtures/test-helpers.ts` with shared utilities (wait for API response helper)
- [X] T009 Configure Playwright config in `playwright.config.ts`: set baseURL, timeout (30s), workers (1), webServer config to start both servers
- [X] T010 Create TypeScript interfaces for test data in `e2e/fixtures/test-data.types.ts` (Person, SearchQuery, TestFlow)

**Checkpoint**: Page Object Model foundation ready - test implementation can now begin

---

## Phase 3: User Story 1 - Complete Main Flow Verification (Priority: P1) 🎯 MVP

**Goal**: Verify end-to-end user flow from landing page through search to person detail view with 5 verification checkpoints

**Independent Test**: Run `npx playwright test e2e/tests/main-flow.spec.ts` and verify all 5 steps pass independently

**Acceptance Criteria**:
- Landing page loads with image and button visible
- Button click transitions to search page
- Typing 2 characters triggers search and displays results
- Clicking first result opens detail view
- All person fields visible in detail view

### Page Objects for User Story 1

> **NOTE: Follow TDD - write page objects BEFORE writing tests, but tests should still fail initially (no app changes needed)**

- [X] T011 [P] [US1] Create LandingPage class in `e2e/pages/landing.page.ts` with elements (heroImage, ctaButton) and actions (navigate, clickCTA, expectImageVisible, expectButtonEnabled)
- [X] T012 [P] [US1] Create SearchPage class in `e2e/pages/search.page.ts` with elements (searchInput, searchResults, resultCards) and actions (typeQuery, expectSearchInputVisible, expectResults, selectResult, getResultCount)
- [X] T013 [P] [US1] Create DetailPage class in `e2e/pages/detail.page.ts` with elements (personName, personEmail, personPhone, personDepartment) and actions (expectAllFieldsVisible, getPersonData)

### Test Implementation for User Story 1

> **NOTE: Write test first (TDD). Test should fail initially if page objects aren't wired up, then pass once all page object actions work**

- [X] T014 [US1] Write main flow test in `e2e/tests/main-flow.spec.ts` covering all 5 checkpoints: (1) landing page load, (2) button click → search page, (3) type 2 chars → results appear, (4) click first result → detail view, (5) verify all fields visible
- [X] T015 [US1] Add network wait in SearchPage.typeQuery() to wait for API response from `/api/people` before proceeding
- [X] T016 [US1] Add explicit assertions in test for each checkpoint with descriptive error messages per FR-008
- [X] T017 [US1] Run test and verify it completes in <30 seconds per SC-001
- [X] T018 [US1] Run test 3 times consecutively to verify deterministic behavior per FR-009

**Checkpoint**: User Story 1 complete - main flow test passes reliably and independently

---

## Phase 4: User Story 2 - Search Functionality Validation (Priority: P2)

**Goal**: Validate search correctly filters results with different input patterns and edge cases

**Independent Test**: Run `npx playwright test e2e/tests/search-variants.spec.ts` to verify search quality independently

**Acceptance Criteria**:
- Search filters results correctly by character match
- Result count matches expected count
- Results display in consistent order
- Edge cases handled (no results, special characters)

### Tests for User Story 2

> **NOTE: These tests use existing SearchPage class from US1 - no new page objects needed**

- [ ] T019 [US2] Create search variants test file in `e2e/tests/search-variants.spec.ts`
- [ ] T020 [P] [US2] Write test case: search with 2 characters returns multiple results (verify count > 0)
- [ ] T021 [P] [US2] Write test case: search with specific string returns exact expected count (load test data fixture)
- [ ] T022 [P] [US2] Write test case: search with non-matching string returns no results (verify "no results" message or empty list)
- [ ] T023 [P] [US2] Write test case: verify result ordering is consistent across multiple test runs
- [ ] T024 [US2] Add test for special characters in search input (verify no crashes, graceful handling)
- [ ] T025 [US2] Add test for very long search string (>50 chars) to verify performance
- [ ] T026 [US2] Run all search tests and verify deterministic results per FR-009

**Checkpoint**: User Story 2 complete - search validation tests pass independently

---

## Phase 5: User Story 3 - Navigation Flow Validation (Priority: P3)

**Goal**: Verify backward navigation works and preserves search state

**Independent Test**: Run `npx playwright test e2e/tests/navigation.spec.ts` to verify navigation independently

**Acceptance Criteria**:
- Back navigation from detail view returns to search page
- Search query and results are preserved after back navigation
- Back from search returns to landing page

### Tests for User Story 3

> **NOTE: These tests use existing page objects - may need to add goBack() method**

- [ ] T027 [US3] Create navigation test file in `e2e/tests/navigation.spec.ts`
- [ ] T028 [US3] Add goBack() method to DetailPage in `e2e/pages/detail.page.ts` that returns SearchPage
- [ ] T029 [P] [US3] Write test case: navigate detail → back → search page reappears with preserved search query
- [ ] T030 [P] [US3] Write test case: navigate search → back → landing page reappears
- [ ] T031 [US3] Write test case: verify search results still visible after back from detail (state persistence)
- [ ] T032 [US3] Verify browser back button works (using page.goBack()) in addition to UI back button
- [ ] T033 [US3] Run navigation tests and verify state preservation works reliably

**Checkpoint**: User Story 3 complete - navigation tests pass independently

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements affecting all tests and production readiness

- [ ] T034 [P] Add screenshot capture on test failure in playwright.config.ts (already configured, verify working)
- [ ] T035 [P] Add trace recording on failure in playwright.config.ts (already configured, verify working)
- [ ] T036 Create CI/CD workflow file in `.github/workflows/e2e-tests.yml` for GitHub Actions
- [ ] T037 Configure CI to run E2E tests on push and pull request events
- [ ] T038 Configure CI to upload Playwright report as artifact on failure
- [ ] T039 [P] Update main project README.md with E2E test section (link to e2e/README.md)
- [ ] T040 [P] Add JSDoc comments to all Page Object classes for maintainability
- [ ] T041 Run full test suite (`npx playwright test`) and verify all tests pass in <60s per contract
- [ ] T042 Validate quickstart.md by following steps to ensure documentation is accurate
- [ ] T043 Run `npx playwright test --project=firefox` to verify cross-browser compatibility

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - install Playwright and create structure
- **Foundational (Phase 2)**: Depends on Setup - BLOCKS all test writing
- **User Stories (Phase 3-5)**: All depend on Foundational phase
  - US1, US2, US3 can proceed in priority order
  - US2 and US3 reuse page objects from US1
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Depends on Foundational (Phase 2) - Creates page objects used by other stories
- **User Story 2 (P2)**: Depends on US1 page objects (SearchPage) - Can start once US1 page objects complete (T011-T013)
- **User Story 3 (P3)**: Depends on US1 page objects (all three pages) - Can start once US1 page objects complete (T011-T013)

### Within Each User Story

**User Story 1**:
1. Create all page objects first (T011-T013) - can run in parallel
2. Write main flow test (T014)
3. Add network waits and assertions (T015-T016)
4. Verify performance and reliability (T017-T018)

**User Story 2**:
1. Create test file (T019)
2. Write all test cases (T020-T025) - can run in parallel
3. Verify deterministic behavior (T026)

**User Story 3**:
1. Create test file (T027)
2. Add goBack() method (T028)
3. Write test cases (T029-T032) - cases T029-T030 can run in parallel
4. Verify reliability (T033)

### Parallel Opportunities

**Within Setup (Phase 1)**:
- All tasks sequential (installation and directory creation)

**Within Foundational (Phase 2)**:
- T007 and T008 can run in parallel (different files)
- T009 and T010 sequential (config depends on knowing structure)

**Within User Story 1**:
- T011, T012, T013 can run in parallel (3 different page object files)
- Rest is sequential (test depends on page objects)

**Within User Story 2**:
- T020-T023 can run in parallel (independent test cases)
- T024-T025 sequential after core tests work

**Within User Story 3**:
- T029-T030 can run in parallel (independent test cases)

**Within Polish (Phase 6)**:
- T034-T035 can run in parallel (config verification)
- T036-T038 sequential (CI workflow setup)
- T039-T040 can run in parallel (documentation)
- T041-T043 sequential (final validation)

---

## Parallel Example: User Story 1

```bash
# Phase 2 - Foundational (some parallel):
Task T007: "Create BasePage in e2e/pages/base.page.ts"
Task T008: "Create test fixtures in e2e/fixtures/test-helpers.ts"
# Wait for both, then:
Task T009: "Configure playwright.config.ts"
Task T010: "Create test data types in e2e/fixtures/test-data.types.ts"

# Phase 3 - User Story 1 page objects (all parallel):
Task T011: "Create LandingPage in e2e/pages/landing.page.ts"
Task T012: "Create SearchPage in e2e/pages/search.page.ts"
Task T013: "Create DetailPage in e2e/pages/detail.page.ts"
# Wait for all three, then:
Task T014: "Write main flow test in e2e/tests/main-flow.spec.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T006)
2. Complete Phase 2: Foundational (T007-T010) - CRITICAL
3. Complete Phase 3: User Story 1 (T011-T018)
4. **STOP and VALIDATE**: Run `npx playwright test e2e/tests/main-flow.spec.ts`
5. Verify test passes and covers all 5 checkpoints
6. **MVP READY**: Main user flow is now verified automatically

**At this point you have a working E2E test for the critical path!**

### Incremental Delivery

1. Setup + Foundational → Test infrastructure ready
2. Add User Story 1 → Main flow verified (MVP!)
3. Add User Story 2 → Search quality verified
4. Add User Story 3 → Navigation verified
5. Polish → CI/CD integration, production-ready

### Parallel Team Strategy

With multiple developers (after Foundational complete):

1. **Developer A**: User Story 1 (T011-T018) - Creates page objects
2. **Developer B**: Wait for T011-T013, then start User Story 2 (T019-T026)
3. **Developer C**: Wait for T011-T013, then start User Story 3 (T027-T033)

**Key**: Page objects from US1 must complete before US2/US3 can start

---

## Task Summary

**Total Tasks**: 43  
**By Phase**:
- Phase 1 (Setup): 6 tasks
- Phase 2 (Foundational): 4 tasks (CRITICAL - blocks all stories)
- Phase 3 (US1 - Main Flow): 8 tasks
- Phase 4 (US2 - Search Variants): 8 tasks
- Phase 5 (US3 - Navigation): 7 tasks
- Phase 6 (Polish): 10 tasks

**Parallelizable Tasks**: 17 tasks marked [P]  
**MVP Scope**: 18 tasks (Phase 1 + Phase 2 + Phase 3)  
**Full Feature**: 43 tasks

**Estimated Execution Time**:
- MVP (P1 only): ~4-6 hours
- With P2 (search): ~6-8 hours
- Full feature (P1-P3 + Polish): ~10-12 hours

**Quality Gates**:
- ✅ After US1: Main flow test passes
- ✅ After US2: Search variants pass
- ✅ After US3: Navigation tests pass
- ✅ After Polish: All tests pass in CI/CD

---

## Notes

- **TDD Approach**: Page objects written first, but tests drive the implementation verification
- **[P] tasks**: Different files, no dependencies, can run in parallel
- **[Story] labels**: Map tasks to user stories (US1, US2, US3) for traceability
- **Each user story independently testable**: Can run test file alone to verify
- **No application code changes**: This feature only adds tests for existing functionality
- **Test data**: Uses existing people.json (read-only, no modifications)
- **Performance target**: Full suite <60s, main flow <30s
- **Reliability**: No retries, tests must be deterministic (100% pass rate when app works)

**Key Success Criteria**:
1. Main flow test (US1) catches regressions in critical path
2. Tests execute quickly (<30s for main flow)
3. Tests are reliable (no flaky failures)
4. Page Object Model makes tests maintainable
5. CI/CD integration prevents broken deployments
