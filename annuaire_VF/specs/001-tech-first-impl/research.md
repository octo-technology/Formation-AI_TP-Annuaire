# Technology Research & Decisions

**Feature**: Technical Foundation & Minimal Runnable MVP  
**Date**: 2026-03-19  
**Context**: First implementation to establish technical stack and development workflow

## Research Summary

This document captures the technology decisions made for the technical foundation of the Annuaire application. All decisions prioritize simplicity, fast development, and alignment with the project constitution.

---

## Decision 1: Backend Framework - Express

**Decision**: Use Express 4.x as the backend web framework

**Rationale**:
- **Simplicity**: Minimalist framework with low learning curve
- **Maturity**: Battle-tested, stable (released 2010, actively maintained)
- **Community**: Largest Node.js framework ecosystem
- **Perfect fit for MVP**: A health check endpoint needs minimal framework features
- **TypeScript support**: Excellent type definitions available (@types/express)

**Alternatives Considered**:
- **Fastify**: More performant but unnecessary for a simple health check; adds complexity
- **Koa**: More modern async/await but smaller ecosystem; no significant benefit for this use case  
- **NestJS**: Too opinionated and heavy for a minimal MVP; overkill for health check

**Trade-offs**:
- ✅ Simplicity and familiarity
- ✅ Extensive documentation and community support
- ⚠️ Slightly slower than Fastify (irrelevant for health check use case)

---

## Decision 2: TypeScript for Both Backend and Frontend

**Decision**: Use TypeScript throughout the entire stack

**Rationale**:
- **Type Safety**: Catches errors at compile time, not runtime
- **Better Developer Experience**: Autocomplete, refactoring, inline documentation
- **Code Quality**: Aligns with Constitution Principle II (maintainability)
- **Consistency**: Same language syntax across frontend and backend
- **Industry Standard**: TypeScript is the default choice for modern Node.js and React projects

**Alternatives Considered**:
- **JavaScript (ES6+)**: Simpler to start but loses type safety; technical debt accumulates
- **No significant alternatives**: TypeScript is the clear choice for maintainability

**Trade-offs**:
- ✅ Type safety prevents bugs
- ✅ Better IDE support
- ⚠️ Slightly longer compile time (negligible for MVP size)
- ⚠️ Learning curve if unfamiliar (offset by better errors and autocomplete)

---

## Decision 3: Node.js 18 LTS

**Decision**: Use Node.js 18 LTS (Long Term Support)

**Rationale**:
- **Stability**: LTS version with support until April 2025
- **Modern Features**: Native fetch, test runner, ECMAScript modules
- **Compatibility**: Excellent compatibility with all chosen tools (Express, Vite, Vitest)
- **Industry Standard**: Most enterprises standardize on LTS versions

**Alternatives Considered**:
- **Node.js 20 LTS**: Newer but Node.js 18 is sufficient
- **Node.js 22 (Current)**: Latest features but not LTS; potential instability

**Trade-offs**:
- ✅ Stable and well-supported
- ✅ All features needed for MVP
- ⚠️ Missing some Node.js 20+ features (not needed for this project)

---

## Decision 4: Vitest for Testing (Backend & Frontend)

**Decision**: Use Vitest as the testing framework for both backend and frontend

**Rationale**:
- **Vite Integration**: Native integration with Vite (already chosen for frontend)
- **Performance**: 5-10x faster than Jest due to ESM and parallel execution
- **Modern**: Designed for ESM-first projects with TypeScript support
- **Jest-Compatible API**: Easy migration path if needed; familiar syntax
- **Single Framework**: Same testing tool for backend and frontend (consistency)

**Alternatives Considered**:
- **Jest**: Industry standard but slower; less optimal for Vite projects
- **Mocha + Chai**: More configuration required; separate libraries

**Trade-offs**:
- ✅ Fast execution (important for TDD workflow)
- ✅ Single testing framework across stack
- ✅ Excellent TypeScript support
- ⚠️ Slightly less mature than Jest (but rapidly adopted)

---

## Decision 5: npm as Package Manager

**Decision**: Use npm (comes with Node.js) as the package manager

**Rationale**:
- **Default**: Ships with Node.js, no additional installation
- **Simplicity**: Works out of the box
- **Sufficient for Simple Monorepo**: Two separate package.json files, no orchestration needed
- **Universality**: Most documentation assumes npm

**Alternatives Considered**:
- **yarn**: Faster but requires separate installation
- **pnpm**: Most efficient but adds tool to learn

**Trade-offs**:
- ✅ Zero setup (comes with Node.js)
- ✅ Most compatible with tutorials and documentation
- ⚠️ Slower than pnpm (acceptable for MVP scale)

---

## Decision 6: React 18 with Vite

**Decision**: Use React 18 with Vite as the build tool

**Rationale**:
- **React 18**: Stable, modern, with concurrent features
- **Vite**: Extremely fast dev server with Hot Module Replacement (HMR)
- **Developer Experience**: Instant dev server startup, fast HMR
- **Simplicity**: Minimal configuration needed
- **TypeScript Support**: First-class TypeScript support

**Alternatives Considered**:
- **Create React App**: Deprecated and no longer maintained
- **Next.js**: Overkill for a single landing page (SSR/SSG not needed)
- **Webpack**: Slower and requires more configuration

**Trade-offs**:
- ✅ Fast development experience
- ✅ Minimal configuration
- ✅ Modern tooling
- ⚠️ Less familiar if coming from CRA (minimal learning curve)

---

## Decision 7: Vanilla CSS (No CSS Framework)

**Decision**: Use plain CSS files without preprocessors or frameworks

**Rationale**:
- **Simplicity**: Aligns with Constitution Principle V (simplicity)
- **Zero Dependencies**: No additional tools or build steps
- **Sufficient for Landing Page**: Single page with minimal styling needs
- **Performance**: No CSS-in-JS runtime or large CSS frameworks
- **Standard**: Pure web standards, no abstractions

**Alternatives Considered**:
- **Tailwind CSS**: Utility-first but requires build step and learning curve
- **CSS Modules**: Scoped CSS but unnecessary for single page
- **styled-components**: CSS-in-JS adds runtime overhead

**Trade-offs**:
- ✅ Zero dependencies
- ✅ Simple and standard
- ✅ No build complexity
- ⚠️ Manual class naming (acceptable for small scope)

---

## Decision 8: Vite Proxy for CORS (No Backend CORS Middleware)

**Decision**: Configure Vite to proxy `/api/*` requests to backend instead of using CORS middleware

**Rationale**:
- **Eliminates CORS Issues**: Frontend and backend appear on same origin to browser
- **Development Best Practice**: Standard approach for local dev with separate dev servers
- **Simpler Backend**: Backend doesn't need CORS configuration
- **Production Path**: Production deployment will use reverse proxy (nginx/Caddy)

**Configuration**:
```typescript
// frontend/vite.config.ts
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      }
    }
  }
})
```

**Alternatives Considered**:
- **CORS Middleware**: Requires backend configuration; more complex; not needed

**Trade-offs**:
- ✅ No CORS configuration needed
- ✅ Production-like setup (reverse proxy)
- ✅ Simpler backend
- ⚠️ Frontend must be running to access backend (acceptable for development)

---

## Decision 9: Native fetch API (No HTTP Client Library)

**Decision**: Use browser's native `fetch()` API for HTTP requests

**Rationale**:
- **Zero Dependencies**: Built into modern browsers
- **Sufficient for Health Check**: Simple GET request doesn't need advanced features
- **Modern Standard**: Fetch is the web standard
- **TypeScript Support**: Excellent type definitions in lib.dom.d.ts

**Alternatives Considered**:
- **axios**: Popular but adds dependency; features (interceptors, auto-JSON) not needed

**Trade-offs**:
- ✅ No dependencies
- ✅ Standard web API
- ✅ TypeScript support
- ⚠️ Slightly more verbose than axios (acceptable for single endpoint)

---

## Decision 10: Simple Monorepo (No Workspace Orchestration)

**Decision**: Single repository with `backend/` and `frontend/` directories, each with separate `package.json`, no workspace orchestration

**Rationale**:
- **Simplicity**: No additional tools (workspaces, lerna, turborepo)
- **Manual Launch**: Explicit control over which services run
- **Independence**: Each service manages its own dependencies
- **Learning**: Clear separation helps understand each part

**Structure**:
```
annuaire/
├── backend/
│   ├── package.json      # Backend dependencies
│   └── src/
├── frontend/
│   ├── package.json      # Frontend dependencies
│   └── src/
└── README.md             # Root instructions
```

**Alternatives Considered**:
- **npm workspaces**: Shared node_modules but adds orchestration complexity
- **Separate repos**: Too much overhead for small project

**Trade-offs**:
- ✅ Simple and explicit
- ✅ Clear boundaries
- ⚠️ Manual coordination (acceptable for single developer)
- ⚠️ Duplicate installations of shared deps (TypeScript, Vitest)

---

## Decision 11: No Linting Initially

**Decision**: Defer ESLint and Prettier setup until after MVP is complete

**Rationale**:
- **Focus on Functionality**: Get working code first
- **TypeScript Provides Safety**: Type checking catches many errors
- **Incremental Adoption**: Can add linting later without refactoring
- **Simplicity**: Fewer tools to configure initially

**Future Consideration**: Add ESLint + Prettier in a future feature

**Trade-offs**:
- ✅ Faster initial setup
- ✅ Focus on learning stack first
- ⚠️ May develop inconsistent style (mitigated by code review)

---

## Decision 12: Port Configuration

**Decision**: 
- Backend: Port 3001
- Frontend: Port 5173 (Vite default)

**Rationale**:
- **Vite Default**: 5173 is Vite's default port (why change it?)
- **Backend on 3001**: Avoids common ports (3000, 8000, 8080)
- **Clear Separation**: Different ports make it obvious which service is which
- **Proxy Configuration**: Frontend proxies `/api/*` to `http://localhost:3001/api/*`

---

## Technology Stack Summary

| Component | Technology | Version | Rationale |
|-----------|-----------|---------|-----------|
| Runtime | Node.js | 18 LTS | Stable, modern features |
| Language | TypeScript | Latest | Type safety, maintainability |
| Backend Framework | Express | 4.x | Simple, mature, perfect for health check |
| Frontend Framework | React | 18 | Industry standard, concurrent features |
| Build Tool | Vite | 5.x | Fast dev experience |
| Testing | Vitest | Latest | Fast, modern, Vite-integrated |
| Package Manager | npm | Latest | Default, sufficient |
| Styling | CSS | Vanilla | Zero dependencies, simple |
| HTTP Client | fetch | Native | Built-in, no dependencies |
| CORS Solution | Vite Proxy | N/A | Development best practice |

---

## Alignment with Constitution

**Principle I - Test-First**: ✅ Vitest enables fast TDD cycles  
**Principle II - Code Quality**: ✅ TypeScript provides type safety  
**Principle III - Data Integrity**: ✅ TypeScript types validate health response structure  
**Principle IV - User Experience**: ✅ Vite provides instant feedback during development  
**Principle V - Simplicity**: ✅ Minimal dependencies, standard tools, no over-engineering

---

## Implementation Notes

- All dependencies will use caret (^) versioning for minor/patch updates
- Backend and frontend have separate `tsconfig.json` with appropriate settings
- Tests co-located with source code for easier maintenance
- No database means no migration tools, ORMs, or connection pooling
- Development-only setup; production deployment considerations deferred

---

**Research Status**: ✅ Complete - All NEEDS CLARIFICATION items resolved
