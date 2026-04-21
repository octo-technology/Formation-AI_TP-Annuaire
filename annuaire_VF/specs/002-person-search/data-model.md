# Data Model: Annuaire - Recherche de Personnes

**Branch**: `002-person-search` | **Date**: March 19, 2026
**Purpose**: Define data entities, attributes, relationships, and validation rules

## Entity: Person

Represents an employee in the organization directory.

### Attributes

| Attribute | Type | Required | Constraints | Description |
|-----------|------|----------|-------------|-------------|
| `uid` | number (long) | Yes | Unique, positive integer | Unique identifier for the person |
| `quadri` | string | Yes | Length: 4, uppercase letters, unique | 4-letter code identifier (e.g., "ABCD") |
| `nom` | string | Yes | Min length: 1, max: 100 | Last name |
| `prenom` | string | Yes | Min length: 1, max: 100 | First name |
| `dateEntree` | string (ISO 8601 date) | Yes | Format: YYYY-MM-DD, must be valid date | Date of entry into the organization |
| `organisation` | string | Yes | Min length: 1, max: 200 | Department or organizational unit |
| `manager` | PersonReference \| null | No | Must reference valid Person if present | Reference to the person's manager |
| `photoFilename` | string | Yes | Valid filename format | Name of the photo file (not used in this iteration) |

### Validation Rules

1. **UID uniqueness**: No two persons can have the same `uid`
2. **Quadrigramme uniqueness**: No two persons can have the same `quadri`
3. **Quadrigramme format**: Must be exactly 4 uppercase letters (A-Z)
4. **Date format**: `dateEntree` must be a valid ISO 8601 date (YYYY-MM-DD)
5. **Date logic**: `dateEntree` should not be in the future
6. **Manager reference**: If `manager` is present, must reference an existing person's `uid`
7. **No circular manager references**: A person cannot be their own manager, directly or indirectly
8. **String trimming**: All string fields should be trimmed of leading/trailing whitespace
9. **Required fields**: `nom`, `prenom`, `organisation`, `quadri` cannot be empty strings

### Relationships

```
Person
  └─ manager: PersonReference? (optional)
       ├─ uid: number
       ├─ nom: string  
       └─ prenom: string
```

**Relationship Rules**:
- A person may have 0 or 1 manager (directors/executives have no manager)
- A person can be the manager of multiple other persons (one-to-many)
- Manager relationship is unidirectional (no need to track direct reports in this iteration)

### State Transitions

Not applicable - Person entities are read-only in this iteration. No state changes.

## Data Models: Storage vs API

### Storage Model (JSON File)

Used internally by backend to read from `backend/src/data/people.json`:

```typescript
interface PersonStorage {
  uid: number;
  quadri: string;
  nom: string;
  prenom: string;
  dateEntree: string; // ISO date string
  organisation: string;
  managerId: number | null; // ID reference (not resolved)
  photoFilename: string;
}
```

**Storage Format Example**:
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

### API Model (REST Response)

Returned by `GET /api/people` endpoint, consumed by frontend:

```typescript
interface Person {
  uid: number;
  quadri: string;
  nom: string;
  prenom: string;
  dateEntree: string; // ISO date string
  organisation: string;
  manager: PersonReference | null; // Resolved reference with details
  photoFilename: string;
}

interface PersonReference {
  uid: number;
  nom: string;
  prenom: string;
}
```

**API Response Example**:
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
      "manager": {
        "uid": 1002,
        "nom": "Smith",
        "prenom": "Jane"
      },
      "photoFilename": "jdoe.jpg"
    },
    {
      "uid": 1002,
      "quadri": "JSMI",
      "nom": "Smith",
      "prenom": "Jane",
      "dateEntree": "2018-05-20",
      "organisation": "Engineering",
      "manager": null,
      "photoFilename": "jsmi.jpg"
    }
  ]
}
```

### Transformation Logic

The **PersonMapper** service transforms storage model to API model:

1. Load all persons from JSON file (storage model)
2. For each person, resolve `managerId` to full `PersonReference`:
   - Look up manager by `uid` in the same dataset
   - Extract only `uid`, `nom`, `prenom` for the reference
   - Set to `null` if `managerId` is null or manager not found
3. Return transformed array of Person objects (API model)

**Benefits**:
- Decouples storage format from API contract
- Allows storage format changes without breaking API consumers
- Resolves relationships at API boundary
- Type-safe transformation with TypeScript

## Validation Strategy

### Backend Validation

Performed when loading JSON file:

1. **Schema validation**: Ensure all required fields present
2. **Type validation**: Ensure correct data types
3. **Format validation**: Validate quadrigramme format, date format
4. **Uniqueness validation**: Check uid and quadri uniqueness
5. **Reference validation**: Verify all managerId references exist
6. **Circular reference detection**: Detect manager reference cycles

**Error Handling**: If validation fails, log error and return 500 Internal Server Error (data corruption)

### Frontend Validation

Minimal validation on frontend:

1. **Search input sanitization**: Trim whitespace, handle special characters
2. **Response schema validation**: Ensure API response matches expected Person shape

**Error Handling**: Display user-friendly error message if data structure is invalid

## Performance Considerations

- **Read-only data**: No write operations, simplifies caching and concurrency
- **In-memory loading**: Entire dataset loaded into memory on backend startup (suitable for <1000 persons)
- **Client-side filtering**: All 500 persons sent to frontend, filtered locally (fast, no network latency)
- **12-hour cache**: Reduces API calls, improves perceived performance
- **Manager resolution cost**: O(n²) worst case, but with 500 persons = ~250k operations, still <100ms

## Future Considerations

**Not implemented in this iteration, but noted for future**:

- **Pagination**: If directory exceeds 1000 persons, add pagination to API
- **Server-side search**: If client-side filtering becomes slow, move filtering to backend
- **Database storage**: Replace JSON file with proper database (PostgreSQL) for better scalability
- **Hierarchical queries**: Add endpoint to fetch organizational hierarchy (manager chains, direct reports)
- **Photo retrieval**: Implement photo serving endpoint when photos are needed
- **Incremental updates**: Add endpoints for CRUD operations if directory becomes editable
