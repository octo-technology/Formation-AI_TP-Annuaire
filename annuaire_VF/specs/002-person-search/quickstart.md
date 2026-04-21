# Quickstart Guide: Annuaire - Recherche de Personnes

**Branch**: `002-person-search` | **Date**: March 19, 2026
**Purpose**: Quick reference for developers implementing the person search feature

## Overview

This feature implements a person search functionality for the Annuaire application. Users can search employees by name, first name, or quadrigramme with real-time filtering. The backend serves person data from a JSON file via REST API, and the frontend implements client-side search with 12-hour browser caching.

## Architecture Summary

```
┌─────────────────┐
│  Landing Page   │  <- Add "Search" button
└────────┬────────┘
         │ Navigate on click
         ▼
┌─────────────────┐
│   Search Page   │  <- New page with search input
└────────┬────────┘
         │ Real-time filtering
         ▼
┌─────────────────┐
│   Person List   │  <- Display filtered results
└────────┬────────┘
         │ Click person
         ▼
┌─────────────────┐
│   Person Card   │  <- Show detailed info
└─────────────────┘

Backend: GET /api/people -> Returns all persons with resolved manager refs
Frontend: Load once, cache 12h in localStorage, filter client-side
```

## Prerequisites

- Node.js 18+ installed
- Backend and frontend development servers running
- Existing codebase with health check endpoint functional
- react-router-dom will be added as new dependency for navigation

## Implementation Checklist

### Phase 1: Backend API (TDD)

**Location**: `backend/src/`

#### 1. Define Types (`types/person.ts`)

```typescript
// Storage model (JSON structure)
export interface PersonStorage {
  uid: number;
  quadri: string;
  nom: string;
  prenom: string;
  dateEntree: string;
  organisation: string;
  managerId: number | null;
  photoFilename: string;
}

// API model (returned to frontend)
export interface Person {
  uid: number;
  quadri: string;
  nom: string;
  prenom: string;
  dateEntree: string;
  organisation: string;
  manager: PersonReference | null;
  photoFilename: string;
}

export interface PersonReference {
  uid: number;
  nom: string;
  prenom: string;
}
```

#### 2. Create Sample Data (`data/people.json`)

```json
{
  "people": [
    {
      "uid": 1001,
      "quadri": "JDOE",
      "nom": "Doe",
      "prenom": "John",
      "dateEntree": "2020-01-15",
      "organisation": "Engineering",
      "managerId": 1002,
      "photoFilename": "jdoe.jpg"
    },
    {
      "uid": 1002,
      "quadri": "JSMI",
      "nom": "Smith",
      "prenom": "Jane",
      "dateEntree": "2018-05-20",
      "organisation": "Engineering",
      "managerId": null,
      "photoFilename": "jsmi.jpg"
    }
  ]
}
```

#### 3. Write Tests FIRST

- `tests/unit/PersonMapper.test.ts` - Test storage-to-API transformation
- `tests/unit/PersonService.test.ts` - Test JSON loading and validation
- `tests/integration/people.test.ts` - Test GET /api/people endpoint

#### 4. Implement Backend

- `models/PersonMapper.ts` - Transform storage model to API model
- `services/PersonService.ts` - Load JSON, validate, apply mapper
- `routes/people.ts` - Express route handler for GET /api/people
- Update `server.ts` - Register people route

**Key Implementation Points**:
- Resolve manager IDs to full PersonReference objects
- Validate all persons have unique UIDs and quadrigrammes
- Handle missing manager IDs gracefully (set to null)
- Return 500 if JSON file corrupted or missing

#### 5. Manual Test

```bash
# Start backend
cd backend && npm run dev

# In another terminal, test endpoint
curl http://localhost:3001/api/people | jq
```

Expected: JSON array of persons with resolved manager references.

---

### Phase 2: Frontend Search (TDD)

**Location**: `frontend/src/`

#### 0. Install Navigation Dependency

```bash
cd frontend
npm install react-router-dom
npm install --save-dev @types/react-router-dom
```

#### 1. Define Types (`types/person.ts`)

Copy Person and PersonReference interfaces from backend.

#### 2. Write Tests FIRST

- `tests/services/peopleApi.test.ts` - Test API client
- `tests/services/sessionCache.test.ts` - Test 12-hour caching logic
- `tests/utils/searchFilter.test.ts` - Test search filtering algorithm
- `tests/components/SearchPage.test.tsx` - Test search page component
- `tests/components/PersonCard.test.tsx` - Test person card display
- `tests/integration/searchWorkflow.test.tsx` - Test end-to-end search flow

#### 3. Implement Utilities & Services

**`services/peopleApi.ts`** - API client:
```typescript
export async function fetchPeople(): Promise<Person[]> {
  const response = await fetch('/api/people');
  if (!response.ok) throw new Error('Failed to fetch people');
  const body = await response.json();
  return body.people;
}
```

**`services/sessionCache.ts`** - 12-hour localStorage cache:
```typescript
const CACHE_KEY = 'annuaire_people';
const TWELVE_HOURS = 12 * 60 * 60 * 1000;

export function getCachedPeople(): Person[] | null {
  const cached = localStorage.getItem(CACHE_KEY);
  if (!cached) return null;
  
  const { timestamp, data } = JSON.parse(cached);
  if (Date.now() - timestamp > TWELVE_HOURS) {
    localStorage.removeItem(CACHE_KEY);
    return null;
  }
  return data;
}

export function setCachedPeople(data: Person[]): void {
  localStorage.setItem(CACHE_KEY, JSON.stringify({
    timestamp: Date.now(),
    data
  }));
}
```

**`utils/searchFilter.ts`** - Client-side search:
```typescript
export function filterPersons(query: string, persons: Person[]): Person[] {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return persons;
  
  return persons.filter(person =>
    person.nom.toLowerCase().includes(lowerQuery) ||
    person.prenom.toLowerCase().includes(lowerQuery) ||
    person.quadri.toLowerCase().includes(lowerQuery)
  );
}
```

#### 4. Implement Components

**`components/SearchPage.tsx`**:
- Load people from cache or API on mount
- Render search input
- Apply real-time filtering on search input change
- Display PersonList with filtered results
- Handle loading and error states

**`components/SearchInput.tsx`**:
- Text input with "Rechercher..." placeholder
- Update search query on change (no debouncing needed)

**`components/PersonList.tsx`**:
- Map filtered persons to clickable list items
- Show "Aucune personne trouvée" when results empty
- Handle person selection to show PersonCard

**`components/PersonCard.tsx`**:
- Display all person fields: nom, prénom, quadri, organisation, manager, dateEntree
- Format date nicely (e.g., "15 janvier 2020")
- Show "Pas de manager" if manager is null
- Simple clean layout (refer to SCPageRecherche.png for inspiration)

**`components/LandingPage.tsx`** (UPDATE):
- Import `useNavigate` from react-router-dom
- Replace alert('en cours de dev') with `navigate('/search')`
- Button remains "Accéder à l'annuaire" (no text change)
- Button enabled when backend health check passes

#### 5. Update Routing (`App.tsx`)

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LandingPage } from './components/LandingPage';
import SearchPage from './components/SearchPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
    </BrowserRouter>
  );
}
```

#### 6. Manual Test

```bash
# Start frontend (ensure backend running)
cd frontend && npm run dev

# Open browser at http://localhost:3000
# 1. Click "Search" button on landing page
# 2. Type in search box -> results filter in real-time
# 3. Click person -> see detailed card
# 4. Close and reopen browser -> data still cached
```

---

## Development Workflow

### TDD Cycle

For each component/service:

1. **RED**: Write failing test
2. **GREEN**: Write minimal code to pass test
3. **REFACTOR**: Clean up code while keeping tests green
4. **COMMIT**: Commit when all tests pass

### Running Tests

```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test

# Watch mode for active development
npm run test:watch

# Coverage report
npm run test:coverage
```

### Code Quality

```bash
# TypeScript compilation check
npm run build

# Linting (if configured)
npm run lint
```

## Key Technical Decisions

| Decision | Rationale |
|----------|-----------|
| **Client-side filtering** | Fast with <500 persons, no network latency |
| **localStorage (not sessionStorage)** | Persists across browser close/reopen for 12h requirement |
| **No debouncing** | Dataset small enough for instant filtering (<50ms) |
| **Substring matching** | More flexible than prefix-only, expected by users |
| **Manager resolved on backend** | Keeps frontend simple, API contract cleaner |
| **JSON file storage** | Sufficient for MVP/initial implementation |
| **react-router-dom** | Standard SPA navigation, clean URLs, well-maintained |
| **Reuse existing button** | Simpler UX - no need for additional navigation button |

## Performance Targets

| Metric | Target | How to Verify |
|--------|--------|---------------|
| Search result display | <300ms | Chrome DevTools Performance tab |
| Page load | <2s | Network tab, measure load time |
| API response | <200ms | curl with time measurement |
| Payload size | <100KB | Network tab, check response size |

## Edge Cases to Handle

| Edge Case | Solution |
|-----------|----------|
| Empty search query | Show all persons (no filter) |
| No matching results | Display "Aucune personne trouvée" |
| API error | Show error message with retry button |
| Cache expired | Automatically refetch from API |
| Manager not found | Display "N/A" or leave empty |
| Special characters in search | Handle with toLowerCase() normalization |

## Debugging Tips

### Backend Issues

```bash
# Check if JSON file loaded correctly
# Add logging in PersonService

# Verify manager resolution
# Add logging in PersonMapper

# Test endpoint directly
curl http://localhost:3001/api/people | jq '.people | length'
```

### Frontend Issues

```bash
# Check cache state
# In browser console:
localStorage.getItem('annuaire_people')

# Clear cache if needed
localStorage.removeItem('annuaire_people')

# Verify API call
# Network tab -> Filter by "people" -> Check response
```

### Common Problems

| Problem | Likely Cause | Solution |
|---------|--------------|----------|
| "Cannot GET /api/people" | Route not registered | Check server.ts imports people route |
| Manager shows [object Object] | Not rendering PersonReference correctly | Access manager.nom, manager.prenom |
| Search not filtering | State not updating | Check onChange handler updates query state |
| Cache not persisting | Using sessionStorage | Change to localStorage |
| Slow search | Re-fetching on every keystroke | Ensure filtering happens client-side |

## Next Steps After Implementation

1. **Manual QA**: Test all user scenarios from spec.md
2. **Performance Profiling**: Verify <300ms search results
3. **Browser Testing**: Test on Chrome, Firefox, Safari
4. **Code Review**: Ensure constitution principles followed
5. **Documentation**: Update README if needed

## Files Modified/Created Summary

### Backend

- ✅ Created: `types/person.ts`, `data/people.json`, `models/PersonMapper.ts`
- ✅ Created: `services/PersonService.ts`, `routes/people.ts`
- ✅ Updated: `server.ts`
- ✅ Created: Multiple test files under `tests/`

### Frontend

- ✅ Installed: `react-router-dom` package
- ✅ Created: `types/person.ts`, `services/peopleApi.ts`, `services/sessionCache.ts`
- ✅ Created: `utils/searchFilter.ts`
- ✅ Created: `components/SearchPage.tsx`, `SearchInput.tsx`, `PersonList.tsx`, `PersonCard.tsx`
- ✅ Updated: `components/LandingPage.tsx` (replace alert with navigation)
- ✅ Updated: `App.tsx` (add BrowserRouter and routes)
- ✅ Created: Multiple test files under `tests/`

## References

- [spec.md](./spec.md) - User scenarios and requirements
- [data-model.md](./data-model.md) - Entity definitions and validation rules
- [contracts/people-api.md](./contracts/people-api.md) - API contract specification
- [research.md](./research.md) - Technical decisions and alternatives considered

---

**Ready to start?** Follow the TDD cycle, write tests first, and implement incrementally. Keep tests green at all times!
