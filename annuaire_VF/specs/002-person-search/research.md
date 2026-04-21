# Research: Annuaire - Recherche de Personnes

**Branch**: `002-person-search` | **Date**: March 19, 2026
**Purpose**: Resolve technical unknowns and document design decisions before Phase 1

## Research Tasks

### Task 1: Scale/Scope - Expected Directory Size

**Question**: What is the expected number of persons in the directory and typical search result size?

**Findings**:
- Based on instructions.txt: "dans un premier temps la liste des personnes est dans un json"
- Typical small-to-medium organization: 50-500 employees
- Large enterprise: 1000-10000+ employees
- Initial implementation is for proof-of-concept/MVP phase

**Decision**: Assumption for initial implementation: **500 persons maximum**

**Rationale**:
- JSON file approach is suitable for <1000 records
- Client-side filtering will be performant with this scale (< 100KB data transfer)
- If directory grows beyond 1000 persons, future iteration can add server-side pagination/filtering
- 12-hour cache strategy is valid for this scale

**Alternatives Considered**:
- Server-side search with pagination: Rejected for now (premature optimization, added complexity)
- Database storage: Rejected for this iteration (requirements specify JSON file)

---

### Task 2: Real-Time Search Best Practices

**Question**: What is the best approach for implementing real-time search as user types?

**Findings**:
- Debouncing: Wait for user to stop typing before filtering (typically 300ms delay)
- Throttling: Limit how often search executes (e.g., max once per 200ms)
- Immediate filtering: Filter on every keystroke (best UX if performant)
- Case-insensitive matching: Standard for search functionality
- Substring matching: More flexible than prefix-only matching

**Decision**: **Immediate filtering with case-insensitive substring matching**

**Rationale**:
- With <500 persons, JavaScript array filtering is instant (<10ms)
- Debouncing unnecessary for such small datasets
- Provides best user experience (SC-002 requires <300ms, we can achieve <50ms)
- Simple implementation without external libraries

**Alternatives Considered**:
- Debouncing with lodash: Rejected (unnecessary dependency for simple case)
- Server-side search: Rejected (adds network latency, contradicts caching strategy)
- Fuzzy matching (Fuse.js): Rejected (added complexity, not required by spec)

**Implementation Notes**:
```typescript
// Pseudo-code approach
function filterPersons(query: string, persons: Person[]): Person[] {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return persons; // Show all if empty search
  
  return persons.filter(person =>
    person.nom.toLowerCase().includes(lowerQuery) ||
    person.prenom.toLowerCase().includes(lowerQuery) ||
    person.quadri.toLowerCase().includes(lowerQuery)
  );
}
```

---

### Task 3: Browser Session Storage for 12-Hour Cache

**Question**: How to implement 12-hour data persistence in browser?

**Findings**:
- sessionStorage: Cleared when browser tab closes (does not meet 12-hour requirement)
- localStorage: Persists across sessions, but never expires automatically
- IndexedDB: More complex API, overkill for simple JSON data
- localStorage + expiration timestamp: Common pattern for timed caching

**Decision**: **localStorage with expiration timestamp**

**Rationale**:
- Meets 12-hour requirement even if user closes/reopens browser
- Simple implementation with JSON serialization
- Built-in browser API, no dependencies
- Easy cache invalidation logic

**Alternatives Considered**:
- sessionStorage: Rejected (doesn't persist across browser close/reopen)
- IndexedDB: Rejected (unnecessary complexity for single JSON object)
- Service Worker cache: Rejected (overkill, requires PWA setup)

**Implementation Notes**:
```typescript
// Pseudo-code approach
interface CachedData {
  timestamp: number;
  data: Person[];
}

function getCachedPeople(): Person[] | null {
  const cached = localStorage.getItem('annuaire_people');
  if (!cached) return null;
  
  const { timestamp, data } = JSON.parse(cached);
  const age = Date.now() - timestamp;
  const TWELVE_HOURS = 12 * 60 * 60 * 1000;
  
  if (age > TWELVE_HOURS) {
    localStorage.removeItem('annuaire_people');
    return null;
  }
  
  return data;
}

function setCachedPeople(data: Person[]): void {
  const cached: CachedData = {
    timestamp: Date.now(),
    data
  };
  localStorage.setItem('annuaire_people', JSON.stringify(cached));
}
```

---

### Task 4: Person Data Model Transformation

**Question**: How to implement separation between storage model and API model?

**Findings**:
- Instructions specify: "le code doit utiliser ce json pour faire un modèle 'typescript' qui est ensuite exploité pour faire le retour (différence entre modèle de stockage et api)"
- DTO (Data Transfer Object) pattern: Common for API responses
- Mapper pattern: Transforms storage format to API format
- TypeScript type safety: Ensures transformation correctness

**Decision**: **Mapper class with TypeScript types for storage and API models**

**Rationale**:
- Separates concerns (storage format can change without affecting API)
- Type-safe transformations prevent runtime errors
- Easy to test in isolation
- Follows clean architecture principles

**Alternatives Considered**:
- Direct JSON exposure: Rejected (violates requirements, no flexibility)
- Class-based models with methods: Rejected (over-engineered for simple data transformation)

**Implementation Notes**:
```typescript
// Storage model (JSON file structure)
interface PersonStorage {
  uid: number;
  quadri: string;
  nom: string;
  prenom: string;
  dateEntree: string; // ISO date string
  organisation: string;
  managerId: number | null; // Reference by ID
  photoFilename: string;
}

// API model (exposed to frontend)
interface Person {
  uid: number;
  quadri: string;
  nom: string;
  prenom: string;
  dateEntree: string;
  organisation: string;
  manager: PersonReference | null; // Resolved reference
  photoFilename: string;
}

interface PersonReference {
  uid: number;
  nom: string;
  prenom: string;
}

class PersonMapper {
  static toApiModel(storage: PersonStorage, allPersons: PersonStorage[]): Person {
    // Resolve manager reference
    const manager = storage.managerId 
      ? allPersons.find(p => p.uid === storage.managerId)
      : null;
    
    return {
      ...storage,
      manager: manager ? {
        uid: manager.uid,
        nom: manager.nom,
        prenom: manager.prenom
      } : null
    };
  }
}
```

---

### Task 5: Edge Case Handling Strategies

**Question**: How to handle edge cases identified in spec?

**Decisions**:

| Edge Case | Strategy |
|-----------|----------|
| Special/accented characters | Normalize both query and data using `String.toLowerCase()` (handles most accents correctly) |
| Hundreds of results | Show all results (with 500 max persons, worst case ~100-200 matches is manageable), add note in quickstart.md for future pagination if needed |
| No search results | Display user-friendly message: "Aucune personne trouvée pour votre recherche" |
| Data not accessible | Catch API errors, show error message: "Impossible de charger l'annuaire. Veuillez réessayer." with retry button |
| Manager doesn't exist | Handle gracefully in mapper: show "N/A" or empty manager field instead of error |
| Person without manager | Valid case (directors/executives), display "Pas de manager" or leave field empty |
| Empty/whitespace search | Show all persons (don't filter), treat as "no search query" |

**Rationale**: Simple, user-friendly error handling that doesn't require complex infrastructure. All edge cases handled with graceful degradation.

---

### Task 6: SPA Navigation and Routing

**Question**: How to implement navigation from Landing Page to Search Page in React SPA?

**Findings**:
- React Router: Industry standard for React navigation
- Native browser routing: Requires full page reloads (not suitable for SPA)
- Custom routing solution: Unnecessary reinvention of the wheel
- Hash routing vs Browser routing: Browser routing provides cleaner URLs

**Decision**: **react-router-dom with BrowserRouter**

**Rationale**:
- Industry standard solution, well-tested and maintained
- Provides declarative routing with `<Routes>` and `<Route>` components
- Supports navigation with `useNavigate()` hook
- BrowserRouter gives clean URLs (/search vs /#/search)
- Small bundle size increase (~10KB) is justified for navigation functionality

**Alternatives Considered**:
- Manual window.location.href manipulation: Rejected (causes full page reload, loses state)
- Hash router: Rejected (uglier URLs, not ideal for modern apps)
- Building custom router: Rejected (unnecessary complexity, maintenance burden)

**Implementation Notes**:
- Existing "Accéder à l'annuaire" button will navigate to /search
- Remove current alert('en cours de dev') behavior
- App.tsx wraps routes with `<BrowserRouter>`
- LandingPage uses `useNavigate()` hook instead of window.location

```typescript
// LandingPage.tsx - Updated button handler
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
const handleButtonClick = () => {
  navigate('/search'); // No alert, direct navigation
};
```

---

## Summary of Decisions

| Area | Decision | Rationale |
|------|----------|-----------|
| **Scale** | 500 persons max for initial implementation | JSON + client-side filtering suitable for this scale |
| **Search Strategy** | Immediate case-insensitive substring matching | Performant (<50ms) with small dataset, best UX |
| **Caching** | localStorage with 12-hour expiration | Meets persistence requirement, simple implementation |
| **Data Model** | Mapper pattern with TypeScript types | Type-safe, separates storage from API, testable |
| **Edge Cases** | Graceful degradation with clear error messages | User-friendly, no complex error recovery needed |
| **Navigation** | react-router-dom with BrowserRouter | Standard SPA routing, clean URLs, small bundle impact |

**All NEEDS CLARIFICATION items resolved. Ready for Phase 1: Design.**
