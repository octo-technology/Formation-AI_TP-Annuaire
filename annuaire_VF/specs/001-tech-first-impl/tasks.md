---

description: "Task list for technical foundation MVP implementation"
---

# Tasks: Technical Foundation & Minimal Runnable MVP

**Input**: Design documents from `/specs/001-tech-first-impl/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are MANDATORY per FR-015, FR-016, FR-018 (Constitution Principle I - Test-First Development)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Mono-repo structure**: `backend/` and `frontend/` at repository root
- Backend: `backend/src/`, `backend/tests/`
- Frontend: `frontend/src/`, `frontend/tests/`

<!-- 
  ============================================================================
  Tasks generated from spec.md user stories (P1: Backend Health Check, P2: Landing Page)
  All tasks follow TDD workflow per Constitution Principle I
  ============================================================================
-->

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize backend and frontend projects with dependencies and configuration

- [ ] T001 Create backend directory structure (src/, tests/, types/) in backend/
- [ ] T002 Create frontend directory structure (src/, tests/, components/, services/, assets/, styles/) in frontend/
- [ ] T003 [P] Initialize backend package.json with Express, TypeScript, Vitest, @types/node, @types/express
- [ ] T004 [P] Initialize frontend package.json with React, TypeScript, Vite, Vitest, React Testing Library
- [ ] T005 [P] Create backend/tsconfig.json with Node.js settings (module: "ESNext", target: "ES2022")
- [ ] T006 [P] Create frontend/tsconfig.json with React settings (jsx: "react-jsx")
- [ ] T007 [P] Create backend/vite.config.ts for Vitest configuration
- [ ] T008 [P] Create frontend/vite.config.ts with Vitest and proxy configuration (forward /api/* to localhost:3001)
- [X] T009 Copy imageLanding.svg from specs/001-tech-first-impl/ to frontend/src/assets/
- [X] T010 Create root README.md with setup instructions for both backend and frontend

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T011 [P] Create backend/tests/setup.ts with Vitest configuration and test utilities
- [X] T012 [P] Create frontend/tests/setup.ts with Vitest + React Testing Library setup
- [X] T013 [P] Create backend/src/types/health.ts with HealthResponse interface and type guards
- [X] T014 [P] Create frontend/src/types/health.ts with HealthResponse interface (shared types)
- [X] T015 Add test scripts to backend/package.json (test, test:watch, test:coverage)
- [X] T016 Add test scripts to frontend/package.json (test, test:watch, test:coverage)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Backend Health Check Endpoint (Priority: P1) 🎯 MVP

**Goal**: Implement backend service with health check endpoint that returns operational status

**Independent Test**: Start backend, call /api/health, receive HTTP 200 with JSON {"status":"healthy","timestamp":"..."}

### Tests for User Story 1 (MANDATORY per FR-015, FR-018) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [X] T017 [P] [US1] Write test: GET /api/health returns 200 status in backend/tests/health.test.ts
- [X] T018 [P] [US1] Write test: Response Content-Type is application/json in backend/tests/health.test.ts
- [X] T019 [P] [US1] Write test: Response body contains status='healthy' and timestamp in backend/tests/health.test.ts
- [X] T020 [P] [US1] Write test: Timestamp is valid ISO 8601 format in backend/tests/health.test.ts
- [X] T021 [P] [US1] Write test: Response time is < 500ms in backend/tests/health.test.ts
- [X] T022 [P] [US1] Write test: Multiple concurrent requests all succeed in backend/tests/health.test.ts

**Checkpoint**: All tests written and FAILING (RED phase)

### Implementation for User Story 1

- [X] T023 [US1] Create backend/src/routes/health.ts with GET /health handler returning HealthResponse
- [X] T024 [US1] Create backend/src/server.ts with Express app initialization and /api/health route
- [X] T025 [US1] Add dev script to backend/package.json (tsx watch src/server.ts on port 3001)
- [X] T026 [US1] Add build script to backend/package.json (tsc compilation)
- [X] T027 [US1] Verify all health check tests PASS (GREEN phase)
- [X] T028 [US1] Create backend/README.md with setup, run, and test instructions

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently (backend health check working)

---

## Phase 4: User Story 2 - Landing Page with Backend Integration (Priority: P2)

**Goal**: Implement frontend landing page with image, health check polling, and dynamic button state

**Independent Test**: Open browser to localhost:5173, see landing page with image, button enabled when backend runs

### Tests for User Story 2 (MANDATORY per FR-016, FR-018) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [X] T029 [P] [US2] Write test: LandingPage component renders with image in frontend/tests/LandingPage.test.tsx
- [X] T030 [P] [US2] Write test: Button labeled "accéder à l'annuaire" is present in frontend/tests/LandingPage.test.tsx
- [X] T031 [P] [US2] Write test: Button is disabled when backendAvailable=false in frontend/tests/LandingPage.test.tsx
- [X] T032 [P] [US2] Write test: Button is enabled when backendAvailable=true in frontend/tests/LandingPage.test.tsx
- [X] T033 [P] [US2] Write test: Clicking enabled button shows alert "en cours de dev" in frontend/tests/LandingPage.test.tsx
- [X] T034 [P] [US2] Write test: Clicking disabled button does nothing in frontend/tests/LandingPage.test.tsx
- [X] T035 [P] [US2] Write test: healthCheck service calls /api/health and parses response in frontend/tests/healthCheck.test.ts
- [X] T036 [P] [US2] Write test: healthCheck service returns false on network error in frontend/tests/healthCheck.test.ts

**Checkpoint**: All tests written and FAILING (RED phase)

### Implementation for User Story 2

- [X] T037 [P] [US2] Create frontend/src/services/healthCheck.ts with fetch call to /api/health
- [X] T038 [P] [US2] Create frontend/src/styles/App.css with landing page styles (button states, layout)
- [X] T039 [US2] Create frontend/src/components/LandingPage.tsx with image, button, and health polling logic
- [X] T040 [US2] Create frontend/src/App.tsx importing LandingPage component
- [X] T041 [US2] Create frontend/src/main.tsx as React entry point with StrictMode
- [X] T042 [US2] Create frontend/index.html with root div and title
- [X] T043 [US2] Add dev script to frontend/package.json (vite on port 5173)
- [X] T044 [US2] Add build script to frontend/package.json (vite build)
- [X] T045 [US2] Verify all frontend tests PASS (GREEN phase)
- [X] T046 [US2] Create frontend/README.md with setup, run, and test instructions

**Checkpoint**: All user stories should now be independently functional (backend + frontend integration working)

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final integration validation and documentation

- [X] T047 [P] Manual integration test: Start backend, verify /api/health responds
- [X] T048 [P] Manual integration test: Start frontend, verify landing page loads
- [X] T049 Manual integration test: With both running, verify button enables within 5 seconds
- [X] T050 Manual integration test: Stop backend, verify button disables within 5 seconds
- [X] T051 Manual integration test: Click enabled button, verify alert displays "en cours de dev"
- [X] T052 Update root README.md with final setup workflow (both services)
- [X] T053 Run all backend tests and verify 100% pass
- [X] T054 Run all frontend tests and verify 100% pass
- [X] T055 Verify quickstart.md instructions match actual setup (validate SC-001: < 10 min setup)

---

## Dependencies & Execution Order

### Phase Dependencies
- Phase 2 (Foundational) MUST complete before Phase 3 (US1) or Phase 4 (US2)
- Phase 3 (US1 - Backend) can run in parallel with Phase 4 (US2 - Frontend) AFTER Phase 2
- Phase 5 (Polish) requires Phase 3 AND Phase 4 complete

### User Story Completion Order
1. **User Story 1 (Backend)** - No dependencies, can start immediately after Phase 2
2. **User Story 2 (Frontend)** - No dependencies on US1 (tests mock backend), can run parallel to US1
3. **Integration** - Requires both US1 and US2 complete

### Suggested Execution
```
Phase 1 (Setup) → Phase 2 (Foundation) → [Phase 3 (US1) ∥ Phase 4 (US2)] → Phase 5 (Polish)
```

---

## Parallel Example: User Story 1 (Backend)

Tasks that CAN run in parallel (marked with [P]):
- T017-T022: All test writing (different test cases)
- After implementation complete:
  - Backend runs independently
  - Can test without frontend

Tasks that MUST run sequentially:
- T023 (route handler) → T024 (server setup) → T027 (verify tests pass)

---

## Parallel Example: User Story 2 (Frontend)

Tasks that CAN run in parallel (marked with [P]):
- T029-T036: All test writing (different test cases)
- T037-T038: Service and styles (independent files)

Tasks that MUST run sequentially:
- T039 (component) depends on T037 (service) and T038 (styles)
- T040 (App) depends on T039 (component)
- T041-T042: Entry point setup must be sequential

---

## Implementation Strategy

### MVP First
**Phase 3 (User Story 1 - Backend Health Check)** is the absolute minimum viable product:
- Validates backend stack (Node.js, TypeScript, Express, Vitest)
- Demonstrates TDD workflow
- Provides testable endpoint
- Can be demoed without frontend

**Recommendation**: Complete Phase 3 first, validate it works, then add Phase 4 (Frontend).

### Test-First Workflow (Per Constitution Principle I)
For EVERY implementation task:
1. **Write test first** (task numbers T017-T022 for US1, T029-T036 for US2)
2. **Run test** → MUST FAIL (RED)
3. **Implement** minimal code to pass test
4. **Run test** → MUST PASS (GREEN)
5. **Refactor** while keeping tests green

### Validation Gates
- ✅ After Phase 3: Backend health check works independently
- ✅ After Phase 4: Frontend works independently (button disabled if no backend)
- ✅ After Phase 5: Full integration works (backend ↔ frontend)

---

## Task Summary

**Total Tasks**: 55 total
- Phase 1 (Setup): 10 tasks
- Phase 2 (Foundational): 6 tasks
- Phase 3 (US1 - Backend): 12 tasks (6 tests + 6 implementation)
- Phase 4 (US2 - Frontend): 18 tasks (8 tests + 10 implementation)
- Phase 5 (Polish): 9 tasks

**Parallel Opportunities**: 
- ~60% of tasks can run in parallel (marked with [P])
- Tests can all be written in parallel
- Independent files can be created in parallel
- Backend and frontend work can proceed simultaneously after Phase 2

**Estimated Time**:
- Phase 1 (Setup): 30-45 minutes
- Phase 2 (Foundation): 15-20 minutes
- Phase 3 (US1): 45-60 minutes
- Phase 4 (US2): 60-90 minutes
- Phase 5 (Polish): 20-30 minutes
- **Total**: 3-4 hours for complete MVP

---

## Alignment with Requirements

| Requirement | Covered by Tasks |
|-------------|------------------|
| FR-001: Backend health check endpoint | T017-T028 (Phase 3) |
| FR-002: Returns HTTP 200 | T017 (test), T023 (implement) |
| FR-003: JSON payload | T018-T019 (test), T023 (implement) |
| FR-006: Landing page with image | T029, T039 |
| FR-007: Button "accéder à l'annuaire" | T030, T039 |
| FR-008: Poll health endpoint | T037, T039 |
| FR-009: Button enabled when healthy | T032, T039 |
| FR-010: Button disabled when unhealthy | T031, T039 |
| FR-012: Alert "en cours de dev" | T033, T039 |
| FR-015: Backend tests | T017-T022, T027 |
| FR-016: Frontend tests | T029-T036, T045 |
| FR-017: README instructions | T010, T028, T046, T052 |
| FR-018: Test-first principle | All test tasks (T017-T022, T029-T036) BEFORE implementation |

---

**Constitution Principle I Compliance**: ✅ All implementation tasks preceded by test tasks (TDD workflow enforced)

**Ready for Implementation**: ✅ Run `/speckit.implement` to begin execution
