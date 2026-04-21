# Tasks: Annuaire - Recherche de Personnes

**Branch**: `002-person-search`  
**Input**: Design documents from `/specs/002-person-search/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/people-api.md

**Tests**: Test tasks included per TDD requirement (Constitution Principle I)
**Organization**: Tasks grouped by user story for independent implementation

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- File paths included in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install dependencies and setup routing structure

- [ ] T001 Install react-router-dom package in frontend/package.json
- [ ] T002 [P] Create backend/src/data/ directory for JSON data storage
- [ ] T003 [P] Create sample people.json file with 5-10 test persons in backend/src/data/people.json

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story

**⚠️ CRITICAL**: All user stories depend on these foundational components

### Data Models & Types (Backend)

- [ ] T004 [P] Define PersonStorage interface in backend/src/types/person.ts
- [ ] T005 [P] Define Person and PersonReference interfaces in backend/src/types/person.ts

### Data Models & Types (Frontend)

- [ ] T006 [P] Define Person and PersonReference interfaces in frontend/src/types/person.ts

### Routing Setup (Frontend)

- [ ] T007 Update App.tsx to use BrowserRouter with Routes for / and /search paths in frontend/src/App.tsx

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Recherche Rapide par Nom/Prénom (Priority: P1) 🎯 MVP

**Goal**: Backend API returns all persons; Frontend displays real-time filterable search results

**Independent Test**: Load search page, type in search box, see filtered results instantly

**Acceptance Criteria**:
- User can search by nom, prénom, or quadrigramme
- Results filter in real-time as user types
- Search is case-insensitive and uses substring matching

### Backend Tests (US1)

> **TDD: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T008 [P] [US1] Unit test for PersonMapper.toApiModel() in backend/tests/unit/PersonMapper.test.ts
- [ ] T009 [P] [US1] Unit test for PersonService.loadPeople() in backend/tests/unit/PersonService.test.ts
- [ ] T010 [US1] Integration test for GET /api/people endpoint in backend/tests/integration/people.test.ts

### Backend Implementation (US1)

- [ ] T011 [P] [US1] Create PersonMapper class with toApiModel() method in backend/src/models/PersonMapper.ts
- [ ] T012 [US1] Create PersonService with loadPeople() method to read JSON in backend/src/services/PersonService.ts
- [ ] T013 [US1] Implement GET /api/people route handler in backend/src/routes/people.ts
- [ ] T014 [US1] Register people route in backend/src/server.ts

### Frontend Tests (US1)

> **TDD: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T015 [P] [US1] Unit test for searchFilter utility in frontend/tests/utils/searchFilter.test.ts
- [ ] T016 [P] [US1] Component test for SearchInput in frontend/tests/components/SearchInput.test.tsx
- [ ] T017 [P] [US1] Component test for PersonList in frontend/tests/components/PersonList.test.tsx
- [ ] T018 [US1] Integration test for search workflow in frontend/tests/integration/searchWorkflow.test.tsx

### Frontend Implementation (US1)

- [ ] T019 [P] [US1] Create searchFilter utility function in frontend/src/utils/searchFilter.ts
- [ ] T020 [P] [US1] Create SearchInput component with real-time onChange in frontend/src/components/SearchInput.tsx
- [ ] T021 [P] [US1] Create PersonList component to display search results in frontend/src/components/PersonList.tsx
- [ ] T022 [US1] Create SearchPage component integrating SearchInput and PersonList in frontend/src/components/SearchPage.tsx

**Checkpoint**: Backend API works, frontend search filters persons by nom/prénom/quadrigramme

---

## Phase 4: User Story 2 - Consultation de Fiche Signalétique (Priority: P1)

**Goal**: Clicking a person in search results shows detailed card with all attributes

**Independent Test**: Search for a person, click result, see complete fiche with manager info

**Acceptance Criteria**:
- All person attributes displayed (uid, quadri, nom, prénom, dateEntree, organisation, manager)
- Manager shown as resolved PersonReference (nom + prénom) or "Pas de manager"
- Date formatted in readable format

### Frontend Tests (US2)

> **TDD: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T023 [P] [US2] Component test for PersonCard in frontend/tests/components/PersonCard.test.tsx

### Frontend Implementation (US2)

- [ ] T024 [US2] Create PersonCard component displaying all person fields in frontend/src/components/PersonCard.tsx
- [ ] T025 [US2] Update PersonList to handle click and show PersonCard in frontend/src/components/PersonList.tsx
- [ ] T026 [US2] Update SearchPage to manage selected person state in frontend/src/components/SearchPage.tsx

**Checkpoint**: Users can view complete person details after clicking search result

---

## Phase 5: User Story 4 - Accès depuis la Page d'Accueil (Priority: P2)

**Goal**: Landing page button navigates to search page instead of showing alert

**Independent Test**: Open landing page, click "Accéder à l'annuaire", land on search page

**Acceptance Criteria**:
- Button "Accéder à l'annuaire" navigates to /search
-Alert('en cours de dev') removed
- Button enabled only when backend health check passes

### Frontend Tests (US4)

> **TDD: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T027 [US4] Update LandingPage.test.tsx to verify navigation to /search in frontend/tests/components/LandingPage.test.tsx

### Frontend Implementation (US4)

- [ ] T028 [US4] Update LandingPage to use useNavigate() hook in frontend/src/components/LandingPage.tsx
- [ ] T029 [US4] Replace alert() with navigate('/search') in button handler in frontend/src/components/LandingPage.tsx

**Checkpoint**: Landing page button navigates to search page

---

## Phase 6: User Story 5 - Performance et Cache 12h (Priority: P3)

**Goal**: Data loaded once, cached 12 hours in localStorage, enabling instant subsequent searches

**Independent Test**: Search persons, close browser, reopen within 12h, data still available without API call

**Acceptance Criteria**:
- First load fetches from API
- Data cached in localStorage with timestamp
- Cache expires after 12 hours
- Subsequent loads use cache if not expired

### Frontend Tests (US5)

> **TDD: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T030 [P] [US5] Unit test for sessionCache get/set/clear in frontend/tests/services/sessionCache.test.ts
- [ ] T031 [P] [US5] Unit test for peopleApi.fetchPeople() in frontend/tests/services/peopleApi.test.ts

### Frontend Implementation (US5)

- [ ] T032 [P] [US5] Create sessionCache utility with 12h expiration logic in frontend/src/services/sessionCache.ts
- [ ] T033 [P] [US5] Create peopleApi service to fetch from /api/people in frontend/src/services/peopleApi.ts
- [ ] T034 [US5] Update SearchPage to load from cache or API on mount in frontend/src/components/SearchPage.tsx

**Checkpoint**: Data persists 12 hours in browser, reducing API calls

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Error handling, edge cases, and final touches

### Error Handling

- [ ] T035 [P] Add error boundary component for SearchPage in frontend/src/components/ErrorMessage.tsx
- [ ] T036 [P] Handle API errors in backend/src/routes/people.ts (JSON not found, validation errors)
- [ ] T037 Update SearchPage to display error states in frontend/src/components/SearchPage.tsx

### Edge Cases (from spec.md)

- [ ] T038 [P] Handle empty search query (show all persons) in searchFilter utility
- [ ] T039 [P] Handle no search results (display "Aucune personne trouvée") in PersonList component
- [ ] T040 [P] Handle persons without manager (display "Pas de manager") in PersonCard component
- [ ] T041 [P] Handle special/accented characters in search (already handled by toLowerCase())

### Validation & Data Integrity

- [ ] T042 [P] Add JSON schema validation in PersonService in backend/src/services/PersonService.ts
- [ ] T043 [P] Validate manager references exist in PersonMapper in backend/src/models/PersonMapper.ts
- [ ] T044 [P] Detect circular manager references in PersonService in backend/src/services/PersonService.ts

### Accessibility & UX

- [ ] T045 [P] Add keyboard navigation support to SearchInput in frontend/src/components/SearchInput.tsx
- [ ] T046 [P] Add ARIA labels to SearchPage components in frontend/src/components/SearchPage.tsx
- [ ] T047 [P] Add loading spinner while fetching data in SearchPage component

**Checkpoint**: All edge cases handled, errors gracefully managed, accessible UI

---

## Dependencies Between User Stories

```
Phase 1 (Setup) ────────────────────────────────────────┐
      │                                                   │
      ▼                                                   │
Phase 2 (Foundation) ◄─────────────────────────────────┤
      │                                                   │
      ├──────► Phase 3 (US1 - P1) 🎯 MVP                │
      │            │                                       │
      │            ▼                                       │
      ├──────► Phase 4 (US2 - P1)                       │
      │            │                                       │
      ├──────► Phase 5 (US4 - P2) ◄────────────────────┤
      │                                                   │
      └──────► Phase 6 (US5 - P3) ◄────────────────────┘
                   │
                   ▼
             Phase 7 (Polish)
```

**MVP Scope**: Phase 1 + Phase 2 + Phase 3 (US1)
- Backend API functional
- Frontend search page with real-time filtering
- Basic person display

**Full Feature**: All phases complete

---

## Parallel Execution Opportunities

### After Phase 2 (Foundation) Complete:

**Parallel Track A (Backend)**:
- T008-T014 (US1 Backend)

**Parallel Track B (Frontend Core)**:
- T015-T022 (US1 Frontend)

**Parallel Track C (Frontend Details)**:
- T023-T026 (US2)

**Parallel Track D (Navigation)**:
- T027-T029 (US4)

**Parallel Track E (Performance)**:
- T030-T034 (US5)

### Phase 7 Polish tasks are all parallelizable (marked with [P])

---

## Implementation Strategy

### Iteration 1: MVP (Recommended for first PR)
- Complete Phase 1, 2, 3
- Delivers: Working search by nom/prénom/quadrigramme
- Can be deployed and tested independently

### Iteration 2: Enhanced UX
- Complete Phase 4
- Delivers: Detailed person cards

### Iteration 3: Full Feature
- Complete Phase 5, 6
- Delivers: Navigation + caching

### Iteration 4: Production Ready
- Complete Phase 7
- Delivers: Error handling + edge cases

---

## Task Summary

- **Total Tasks**: 47
- **Setup/Foundation**: 7 tasks (T001-T007)
- **US1 (P1 - Search)**: 15 tasks (T008-T022)
- **US2 (P1 - Person Card)**: 4 tasks (T023-T026)
- **US4 (P2 - Navigation)**: 3 tasks (T027-T029)
- **US5 (P3 - Caching)**: 5 tasks (T030-T034)
- **Polish**: 13 tasks (T035-T047)

**Parallelizable Tasks**: 29 tasks marked with [P] (62% can run in parallel)

**MVP Task Count**: 22 tasks (Phase 1-3) for working search functionality

---

## Notes

- **Test-First**: All test tasks (marked with TDD reminder) MUST be written and failing before implementation
- **Independence**: Each user story phase is independently deployable
- **Manager Resolution**: Handled by PersonMapper on backend (T011, T013)
- **User Story 3**: Quadrigramme search already included in US1's filter logic (no separate phase needed)
- **Photo Retrieval**: Explicitly excluded per spec (photoFilename stored but not served)
- **Scale**: Design assumes ~500 persons max (per research.md decision)
