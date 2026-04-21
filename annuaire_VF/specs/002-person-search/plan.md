# Implementation Plan: Annuaire - Recherche de Personnes

**Branch**: `002-person-search` | **Date**: March 19, 2026 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-person-search/spec.md`

**Note**: This plan is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Implementation of a person search feature for the Annuaire application. Users can search for employees by name, first name, or quadrigramme with real-time filtering results. The feature includes a search page accessible from the landing page, displaying search results instantly and showing detailed person cards with organization, manager, and entry date information. Data is loaded once from JSON and cached for 12 hours in browser session storage.

## Technical Context

**Language/Version**: TypeScript 5.3+ (Backend: Node.js, Frontend: React 18)  
**Primary Dependencies**: Backend: Express.js 4.18+, Frontend: React 18.2+ with Vite 5.0+, react-router-dom for navigation  
**Storage**: JSON file (temporary), browser sessionStorage for 12-hour caching  
**Testing**: Vitest 1.1+ for both backend and frontend  
**Target Platform**: Web application (browser + Node.js server)
**Project Type**: Full-stack web application (REST API + React SPA)  
**Performance Goals**: Search results <300ms, page load <2s, real-time filtering as user types  
**Constraints**: 12-hour data persistence in browser, no photo retrieval in this iteration  
**Scale/Scope**: NEEDS CLARIFICATION - expected number of persons in directory, typical search result size

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Principle I - Test-First Development**:
- [x] Testing strategy identified (framework, test types) - Vitest for both backend and frontend, contract tests for API, component tests for React, integration tests for workflows
- [x] Test-writing approach documented before implementation starts - TDD enforced per constitution, tests written before implementation

**Principle II - Code Quality**:
- [x] Code quality tools specified (linters, formatters) - TypeScript strict mode, ESLint + Prettier standard (already in use in existing codebase)
- [x] Review process defined - Code reviews required before merging per constitution

**Principle III - Data Integrity**:
- [x] Data validation requirements identified - Input validation for search queries, JSON schema validation for person data, manager references validation
- [x] Database constraints planned (if applicable) - N/A for this iteration (JSON file source)
- [x] Privacy/security considerations documented - Personal data (names, organization) handled per GDPR requirements, no sensitive data exposed beyond necessary

**Principle IV - User Experience**:
- [x] User needs clearly articulated - Search by name/prénom/quadrigramme with real-time results, clear person card display
- [x] Performance targets defined - Search results <300ms, page load <2s, real-time filtering
- [x] Accessibility requirements considered - Keyboard navigation for search, semantic HTML, ARIA labels for screen readers

**Principle V - Simplicity**:
- [x] Solution approach is the simplest that meets requirements - In-memory filtering on frontend (after initial load), no complex query engine needed
- [x] New dependencies justified - react-router-dom required for SPA navigation between landing page and search page
- [x] Feature scope well-defined and minimal - Photo retrieval explicitly excluded, focus on core search functionality

**GATE STATUS**: ✅ PASSED - All constitution principles satisfied, no violations to justify

## Project Structure

### Documentation (this feature)

```text
specs/002-person-search/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   └── people-api.md    # GET /api/people contract
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── models/
│   │   ├── Person.ts           # TypeScript model for Person entity
│   │   └── PersonMapper.ts     # Storage model -> API model transformation
│   ├── routes/
│   │   ├── health.ts           # EXISTING: Health check endpoint
│   │   └── people.ts           # NEW: GET /api/people endpoint
│   ├── services/
│   │   └── PersonService.ts    # NEW: Business logic for person data loading
│   ├── data/
│   │   └── people.json         # NEW: JSON source file with person data
│   ├── types/
│   │   ├── health.ts           # EXISTING
│   │   └── person.ts           # NEW: Person-related types
│   └── server.ts               # EXISTING: Express server (update to register /api/people route)
└── tests/
    ├── unit/
    │   ├── PersonMapper.test.ts    # NEW: Unit tests for model transformation
    │   └── PersonService.test.ts   # NEW: Unit tests for service logic
    ├── integration/
    │   └── people.test.ts          # NEW: Integration tests for /api/people endpoint
    └── setup.ts                    # EXISTING

frontend/
├── src/
│   ├── components/
│   │   ├── LandingPage.tsx         # EXISTING: Update to navigate to /search (remove alert)
│   │   ├── SearchPage.tsx          # NEW: Main search page component
│   │   ├── SearchInput.tsx         # NEW: Real-time search input component
│   │   ├── PersonList.tsx          # NEW: Display list of search results
│   │   ├── PersonCard.tsx          # NEW: Display detailed person information
│   │   └── ErrorMessage.tsx        # NEW: Display error states
│   ├── services/
│   │   ├── healthCheck.ts          # EXISTING
│   │   ├── peopleApi.ts            # NEW: API client for /api/people
│   │   └── sessionCache.ts         # NEW: 12-hour browser session storage management
│   ├── types/
│   │   ├── health.ts               # EXISTING
│   │   └── person.ts               # NEW: Person-related types (shared with backend)
│   ├── utils/
│   │   └── searchFilter.ts         # NEW: Client-side search filtering logic
│   ├── App.tsx                     # EXISTING: Update to add BrowserRouter and /search route
│   └── main.tsx                    # EXISTING
└── tests/
    ├── components/
    │   ├── LandingPage.test.tsx    # EXISTING: Update tests
    │   ├── SearchPage.test.tsx     # NEW: Component tests
    │   ├── SearchInput.test.tsx    # NEW: Component tests
    │   ├── PersonList.test.tsx     # NEW: Component tests
    │   └── PersonCard.test.tsx     # NEW: Component tests
    ├── services/
    │   ├── peopleApi.test.ts       # NEW: API client tests
    │   └── sessionCache.test.ts    # NEW: Cache logic tests
    ├── integration/
    │   └── searchWorkflow.test.tsx # NEW: End-to-end search workflow test
    └── setup.ts                    # EXISTING
```

**Structure Decision**: Selected Web application structure (Option 2) because project has distinct backend (Express/Node.js) and frontend (React) codebases. This matches the existing repository structure with separate backend/ and frontend/ directories, each with their own package.json, TypeScript configuration, and test setup.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

**Status**: No constitution violations identified. The solution follows all five principles:
- Test-first development with Vitest
- Existing code quality tools (TypeScript, ESLint, Prettier)
- Simple data validation for person data
- Clear UX requirements with performance targets
- Minimal scope with no new dependencies

No complexity justification needed.
