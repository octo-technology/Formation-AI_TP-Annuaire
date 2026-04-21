# Annuaire Development Guidelines

Auto-generated from feature plans. Last updated: 2026-03-19 (Feature 003: E2E Testing)

## Active Technologies

### Backend
- **Language**: TypeScript + Node.js 18 LTS
- **Framework**: Express 4.x
- **Testing**: Vitest
- **Package Manager**: npm
- **Server Port**: 3001

### Frontend
- **Language**: TypeScript + React 18
- **Build Tool**: Vite 5.x
- **Testing**: Vitest + React Testing Library
- **E2E Testing**: Playwright Test (browser automation)
- **Package Manager**: npm
- **Dev Server Port**: 5173
- **Styling**: CSS vanilla (plain .css files)
- **HTTP Client**: fetch (native)
- **Routing**: react-router-dom (for SPA navigation)

### Integration
- **CORS Solution**: Vite proxy (forwards `/api/*` to `http://localhost:3001/api/*`)
- **Project Structure**: Mono-repo with `backend/` and `frontend/` directories

## Project Structure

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
```

## Commands

### Backend

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with auto-reload (port 3001) |
| `npm test` | Run tests once with Vitest |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm run start` | Run production build |

### Frontend

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server (port 5173) |
| `npm test` | Run tests once with Vitest |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run build` | Build for production (output to dist/) |
| `npm run preview` | Preview production build locally |

## Code Style

### TypeScript

- Use **explicit types** for function parameters and return values
- Use **interfaces** for object shapes
- Use **type guards** for runtime type checking
- Enable **strict mode** in tsconfig.json
- Use **ESM syntax** (import/export, not require)

**Example**:
```typescript
interface HealthResponse {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  message?: string;
}

function createHealthResponse(): HealthResponse {
  return {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    message: 'Backend service is running',
  };
}
```

### React/TSX

- Use **functional components** with hooks (not class components)
- Use **TypeScript** for all component props
- Use **React 18 features** (useId, useTransition if needed)
- Keep components **small and focused** (single responsibility)
- Co-locate **tests** with components

**Example**:
```tsx
interface LandingPageProps {
  backendAvailable: boolean;
  onButtonClick: () => void;
}

export function LandingPage({ backendAvailable, onButtonClick }: LandingPageProps) {
  return (
    <div className="landing-page">
      <img src="/assets/imageLanding.svg" alt="Landing" />
      <button disabled={!backendAvailable} onClick={onButtonClick}>
        accéder à l'annuaire
      </button>
    </div>
  );
}
```

### Testing with Vitest

- **Write tests first** (TDD - Constitution Principle I)
- Use **describe/it/expect** structure (Jest-compatible API)
- Use **React Testing Library** for component tests
- Test **behavior, not implementation**
- Aim for **100% coverage** on business logic

**Example**:
```typescript
import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/server';

describe('GET /api/health', () => {
  it('should return 200 and healthy status', async () => {
    const response = await request(app).get('/api/health');
    
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('status', 'healthy');
    expect(response.body).toHaveProperty('timestamp');
  });
});
```

### E2E Testing with Playwright

- **Write E2E tests** for critical user flows
- Use **Page Object Model** for maintainability and reusability
- Use **accessible selectors** (roles, labels) where possible
- Wait for **network responses** before assertions (avoid flaky tests)
- Tests must be **deterministic** (no retries, no random data)

**Project Structure**:
```text
e2e/
├── tests/
│   ├── main-flow.spec.ts       # P1: Main user flow
│   ├── search-variants.spec.ts # P2: Search tests
│   └── navigation.spec.ts      # P3: Navigation tests
├── pages/
│   ├── base.page.ts            # Base page class
│   ├── landing.page.ts         # Landing page object
│   ├── search.page.ts          # Search page object
│   └── detail.page.ts          # Detail page object
└── fixtures/
    └── test-helpers.ts         # Shared utilities
```

**Example (Page Object)**:
```typescript
export class SearchPage extends BasePage {
  get searchInput() { return this.page.getByRole('textbox', { name: /search/i }); }
  get firstResult() { return this.page.getByRole('listitem').first(); }
  
  async typeQuery(text: string): Promise<void> {
    await this.searchInput.fill(text);
    // Wait for API response to avoid flaky tests
    await this.page.waitForResponse(resp => resp.url().includes('/api/people'));
  }
  
  async selectFirstResult(): Promise<DetailPage> {
    await this.firstResult.click();
    return new DetailPage(this.page);
  }
}
```

**Running E2E Tests**:
```bash
npx playwright test              # Run all tests
npx playwright test --ui         # Interactive mode
npx playwright test --headed     # See browser
npx playwright show-report       # View HTML report
```

**Key Principles**:
- Use `waitForResponse()` for API calls before assertions
- Use `expect().toBeVisible()` with built-in retry logic
- Avoid `waitForTimeout()` - use condition-based waits
- Each test should be independent (clean state in `beforeEach`)
- Tests run sequentially (1 worker) to avoid race conditions

### CSS

- Use **vanilla CSS** (no preprocessors initially)
- Use **semantic class names** (.landing-page, .button-primary)
- Keep styles **simple and minimal**
- Use **CSS custom properties** for colors and spacing if needed

**Example**:
```css
.landing-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
}

.button {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  cursor: pointer;
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

## Recent Changes

### Feature 003: E2E Test Coverage for Main User Flow (2026-03-19)

**Added**:
- Playwright E2E testing framework for browser automation
- Page Object Model (POM) architecture for test maintainability
- Main flow test: landing page → search → person detail
- Automatic application lifecycle management (start/stop servers)
- CI/CD integration with GitHub Actions

**New Technologies**:
- **Playwright Test**: Multi-browser E2E testing framework
- **Page Object Model**: Test architecture pattern for reusable page components
- **Auto-waiting**: Built-in waits for elements and network requests
- **Trace/Screenshot**: Automatic debugging artifacts on test failure

**Test Structure**:
```text
e2e/
├── tests/           # Test specifications
├── pages/           # Page Object Model classes
└── fixtures/        # Shared test utilities
```

**Commands**:
```bash
npx playwright test         # Run all E2E tests
npx playwright test --ui    # Interactive debugging mode
npx playwright show-report  # View test results
```

**Key Files**:
- Config: `playwright.config.ts`
- Tests: `e2e/tests/main-flow.spec.ts`, `e2e/tests/search-variants.spec.ts`
- Pages: `e2e/pages/landing.page.ts`, `e2e/pages/search.page.ts`, `e2e/pages/detail.page.ts`
- Docs: `specs/003-e2e-main-flow/quickstart.md`, `specs/003-e2e-main-flow/research.md`

---

### Feature 002: Person Search Directory (2026-03-19)

**Added**:
- Person directory REST API (`GET /api/people`)
- Real-time client-side search by name/firstname/quadrigramme
- 12-hour browser caching with localStorage
- Person data model with storage-to-API transformation (Mapper pattern)
- Search Page with PersonCard component for detailed view
- JSON file data source for initial implementation

**New Technologies**:
- **localStorage API**: 12-hour persistence with expiration timestamp
- **Client-side filtering**: Real-time substring matching (case-insensitive)
- **Mapper Pattern**: PersonMapper transforms storage model to API model
- **Manager resolution**: Backend resolves manager ID references to full objects
- **react-router-dom**: SPA routing with BrowserRouter and useNavigate hook

**Data Flow**:
1. Backend loads JSON → validates → resolves manager refs → exposes via API
2. Frontend fetches once → caches in localStorage (12h TTL)
3. User types → filters cached data client-side → instant results
4. User selects person → displays detailed card with all attributes

**Key Files**:
- Backend: `models/PersonMapper.ts`, `services/PersonService.ts`, `routes/people.ts`, `data/people.json`
- Frontend: `components/SearchPage.tsx`, `services/peopleApi.ts`, `services/sessionCache.ts`, `utils/searchFilter.ts`

---

### Feature 001: Technical Foundation & Minimal Runnable MVP (2026-03-19)

**Added**:
- Node.js/TypeScript backend with Express
- React/TypeScript frontend with Vite
- Health check endpoint (`GET /api/health`)
- Landing page with dynamic button state
- Vite proxy for backend communication (eliminates CORS)
- Vitest testing framework for both backend and frontend
- Mono-repo structure with separate backend/ and frontend/ directories

**Stack Decisions**:
- TypeScript for type safety across the stack
- Vite for fast frontend development
- Vitest for fast, modern testing (replaces Jest)
- Vanilla CSS to minimize dependencies
- Native fetch API (no axios)

<!-- MANUAL ADDITIONS START -->
<!-- You can add custom guidelines, conventions, or notes here -->
<!-- MANUAL ADDITIONS END -->
