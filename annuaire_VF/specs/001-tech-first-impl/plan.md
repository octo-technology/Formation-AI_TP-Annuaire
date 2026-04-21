# Implementation Plan: Technical Foundation & Minimal Runnable MVP

**Branch**: `001-tech-first-impl` | **Date**: 2026-03-19 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-tech-first-impl/spec.md`

**Note**: This plan implements a minimal technical foundation with a backend health check endpoint and a frontend landing page that integrates with the backend.

## Summary

Implement a Node.js/TypeScript backend with a single health check endpoint and a React/TypeScript frontend displaying a landing page. The frontend polls the backend health status and enables/disables a button accordingly. This validates the complete technical stack (backend ↔ frontend) without complex business logic, establishing the foundation for future development.

## Technical Context

**Backend**:
- **Language/Version**: TypeScript + Node.js 18 LTS
- **Framework**: Express 4.x
- **Testing**: Vitest
- **Package Manager**: npm
- **Server Port**: 3001

**Frontend**:
- **Language/Version**: TypeScript + React 18
- **Build Tool**: Vite 5.x
- **Testing**: Vitest + React Testing Library
- **Package Manager**: npm
- **Dev Server Port**: 5173 (Vite default)
- **Styling**: CSS vanilla (plain .css files)

**Integration**:
- **HTTP Client**: fetch (native, no dependencies)
- **CORS Solution**: Vite proxy configuration (forwards `/api/*` to `http://localhost:3001/api/*`)
- **Project Structure**: Mono-repo with `backend/` and `frontend/` directories
- **Development**: Manual separate launches (not orchestrated)
- **Linting**: None for MVP (deferred to later)

**Performance Goals**: 
- Backend health check responds in < 500ms
- Frontend loads in < 2 seconds
- Button state updates within 5 seconds of backend status change

**Constraints**: 
- No database (stateless health check)
- No authentication
- Single-page application (no routing)
- Development-only setup (not production-ready)

**Scale/Scope**: 
- Single developer
- Local development only
- < 100 lines of backend code
- < 200 lines of frontend code

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Principle I - Test-First Development**:
- [x] Testing strategy identified: Vitest for both backend and frontend
- [x] Test-writing approach documented: TDD cycle with tests before implementation
- [x] Backend health check will have unit tests
- [x] Frontend button logic will have component tests

**Principle II - Code Quality**:
- [x] Code quality tools specified: TypeScript provides type safety
- [x] Review process defined: Manual review before merging
- [x] No linter initially (deferred per user request)
- [x] TypeScript enforces code structure and type safety

**Principle III - Data Integrity**:
- [x] Data validation requirements identified: Health status must be valid JSON
- [x] Database constraints: N/A (no database in this MVP)
- [x] Privacy/security considerations: No sensitive data; health endpoint is public

**Principle IV - User Experience**:
- [x] User needs clearly articulated: Visual landing page with backend integration feedback
- [x] Performance targets defined: < 500ms health check, button updates within 5s
- [x] Accessibility: Basic HTML semantics (button disabled state)

**Principle V - Simplicity**:
- [x] Solution approach is the simplest: Vanilla CSS, fetch API, no unnecessary frameworks
- [x] New dependencies justified: Express (backend), React (frontend), Vite (build), Vitest (testing)
- [x] Feature scope well-defined and minimal: Only health check + landing page

**Status**: ✅ ALL GATES PASSED

## Project Structure

### Documentation (this feature)

```text
specs/001-tech-first-impl/
├── plan.md              # This file
├── spec.md              # Feature specification
├── research.md          # Technology research and decisions
├── data-model.md        # Data structures (minimal for health status)
├── quickstart.md        # Setup and run instructions
├── contracts/           # API contracts
│   └── health.md        # Health check endpoint spec
├── checklists/          # Quality checklists
│   └── requirements.md  # Requirements validation
├── LandingPage.png      # Landing page design reference
└── imageLanding.svg     # Image to display on landing page
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── server.ts        # Express server setup
│   ├── routes/
│   │   └── health.ts    # Health check route handler
│   └── types/
│       └── health.ts    # TypeScript types for health response
├── tests/
│   ├── health.test.ts   # Health check endpoint tests
│   └── setup.ts         # Vitest test setup
├── package.json
├── tsconfig.json
├── vite.config.ts       # Vitest configuration
└── README.md

frontend/
├── src/
│   ├── main.tsx         # React app entry point
│   ├── App.tsx          # Main App component
│   ├── components/
│   │   └── LandingPage.tsx  # Landing page component
│   ├── services/
│   │   └── healthCheck.ts   # Health check API service
│   ├── types/
│   │   └── health.ts    # TypeScript types
│   ├── assets/
│   │   └── imageLanding.svg  # Landing page image
│   └── styles/
│       └── App.css      # Application styles
├── tests/
│   ├── LandingPage.test.tsx  # Component tests
│   └── setup.ts         # Vitest + RTL setup
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts       # Vite + Vitest configuration
└── README.md

README.md                # Root README with setup instructions
```

**Structure Decision**: Mono-repo with two separate directories (`backend/` and `frontend/`) sharing the same root. Each has its own `package.json`, allowing independent dependency management while keeping everything in one repository. No workspace orchestration (npm workspaces) - manual launch of each service.

## Complexity Tracking

> **Status**: No constitution violations. Solution is appropriately simple for the scope.

**Justification**: 
- TypeScript adds type safety without significant complexity
- Vite proxy eliminates CORS issues elegantly
- Minimal dependencies (Express, React, Vite, Vitest only)
- No database, no authentication, no complex state management
- Aligns with Constitution Principle V (Simplicity)

---

## Phase 0: Research & Technology Decisions

See [research.md](research.md) for detailed technology research and decision rationale.

**Key Decisions**:
1. **Backend Framework**: Express chosen for simplicity and ubiquity
2. **Language**: TypeScript for type safety and better DX
3. **Testing**: Vitest for fast, modern testing across both backend and frontend
4. **Frontend**: React 18 with Vite for fast development experience
5. **CORS Solution**: Vite proxy instead of CORS middleware
6. **Styling**: Vanilla CSS to minimize dependencies

---

## Phase 1: Design Artifacts

### Data Model

See [data-model.md](data-model.md) for complete data structures.

**Summary**: 
- Health status response (JSON)
- Frontend state (backend availability, button enabled)

### API Contracts

See [contracts/](contracts/) for complete API specifications.

**Summary**:
- `GET /api/health` - Returns backend health status

### Quickstart Guide

See [quickstart.md](quickstart.md) for complete setup and run instructions.

**Summary**:
- Clone repo
- Install backend dependencies
- Install frontend dependencies  
- Start backend on port 3001
- Start frontend on port 5173
- Open browser to http://localhost:5173

---

## Phase 2: Implementation Tasks

Implementation tasks will be generated by `/speckit.tasks` command in the next phase.

**Expected Task Structure**:
1. **Phase 1 - Setup**: Initialize backend and frontend projects
2. **Phase 2 - Backend**: Implement health check endpoint with tests
3. **Phase 3 - Frontend**: Implement landing page with backend integration
4. **Phase 4 - Integration**: End-to-end validation

---

## Development Workflow

### Local Development

1. **Terminal 1 - Backend**:
   ```bash
   cd backend
   npm install
   npm run dev  # Starts TypeScript compilation + server on port 3001
   ```

2. **Terminal 2 - Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev  # Starts Vite dev server on port 5173
   ```

3. **Browser**: Navigate to `http://localhost:5173`

### Testing

**Backend tests**:
```bash
cd backend
npm test        # Run all tests
npm run test:watch  # Watch mode
```

**Frontend tests**:
```bash
cd frontend
npm test        # Run all tests
npm run test:watch  # Watch mode
```

### Build

**Backend**:
```bash
cd backend
npm run build   # Compiles TypeScript to JavaScript
```

**Frontend**:
```bash
cd frontend
npm run build   # Creates production build in dist/
```

---

## Risk Mitigation

| Risk | Mitigation Strategy | Status |
|------|-------------------|--------|
| TypeScript complexity for beginners | Simple types only; no advanced TS features | Mitigated |
| Vite proxy configuration issues | Well-documented pattern; test early | Mitigated |
| Test framework setup | Vitest has great docs; similar to Jest | Mitigated |
| Manual service orchestration | Clear instructions in quickstart.md | Accepted |
| No linting may lead to inconsistent code | TypeScript provides type checking; linting deferred | Accepted |

---

## Next Steps

1. ✅ Phase 0 complete: Technology decisions documented in [research.md](research.md)
2. ✅ Phase 1 complete: Design artifacts created
3. ⏭️ **Next**: Run `/speckit.tasks` to generate implementation tasks
4. ⏭️ Then: Run `/speckit.implement` to execute tasks

---

**Constitution Re-check Post-Design**: ✅ All principles still satisfied. Design maintains simplicity while delivering required functionality.
