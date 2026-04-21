# API Contract: GET /api/people

**Branch**: `002-person-search` | **Date**: March 19, 2026
**Purpose**: Define the public contract for the people directory API endpoint

## Endpoint Overview

Retrieves the complete list of persons in the organization directory with resolved manager references.

## Request

### HTTP Method & Path

```
GET /api/people
```

### Headers

| Header | Required | Value | Description |
|--------|----------|-------|-------------|
| `Accept` | No | `application/json` | Expected response format (default if omitted) |

### Query Parameters

None. This endpoint returns all persons without filtering (filtering done client-side).

### Request Body

None (GET request).

### Example Request

```http
GET /api/people HTTP/1.1
Host: localhost:3001
Accept: application/json
```

```bash
curl http://localhost:3001/api/people
```

## Response

### Success Response (200 OK)

Returns an array of person objects with resolved manager references.

**Status Code**: `200 OK`

**Content-Type**: `application/json`

**Body Schema**:

```typescript
{
  people: Person[]
}

interface Person {
  uid: number;                      // Unique identifier
  quadri: string;                   // 4-letter code (uppercase)
  nom: string;                      // Last name
  prenom: string;                   // First name
  dateEntree: string;               // ISO 8601 date (YYYY-MM-DD)
  organisation: string;             // Department/organizational unit
  manager: PersonReference | null;  // Manager reference (null for executives)
  photoFilename: string;            // Photo filename (not served in this iteration)
}

interface PersonReference {
  uid: number;      // Manager's unique identifier
  nom: string;      // Manager's last name
  prenom: string;   // Manager's first name
}
```

**Example Response**:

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
    },
    {
      "uid": 1003,
      "quadri": "MDUR",
      "nom": "Durand",
      "prenom": "Marie",
      "dateEntree": "2021-03-10",
      "organisation": "Marketing",
      "manager": {
        "uid": 1002,
        "nom": "Smith",
        "prenom": "Jane"
      },
      "photoFilename": "mdur.jpg"
    }
  ]
}
```

### Error Responses

#### 500 Internal Server Error

Returned when the server cannot load or process the person data (e.g., JSON file missing, corrupted, or validation failure).

**Status Code**: `500 Internal Server Error`

**Content-Type**: `application/json`

**Body Schema**:

```typescript
{
  error: string;   // Human-readable error message
  code: string;    // Machine-readable error code
}
```

**Example Response**:

```json
{
  "error": "Unable to load person data",
  "code": "DATA_LOAD_ERROR"
}
```

#### 503 Service Unavailable

Returned when the backend service is temporarily unavailable (e.g., during deployment or restart).

**Status Code**: `503 Service Unavailable`

**Content-Type**: `application/json`

**Body Schema**:

```typescript
{
  error: string;
  code: string;
}
```

**Example Response**:

```json
{
  "error": "Service temporarily unavailable",
  "code": "SERVICE_UNAVAILABLE"
}
```

## Contract Guarantees

### Data Integrity

1. **Uniqueness**: Each person has a unique `uid` and `quadri`
2. **Manager Resolution**: All `manager` references are resolved to valid persons or `null`
3. **No Circular References**: No person is their own manager (directly or indirectly)
4. **Complete Data**: All required fields are present and non-empty
5. **Valid Dates**: All `dateEntree` values are valid ISO 8601 dates

### Performance

1. **Response Time**: Target <200ms for typical dataset (500 persons)
2. **Payload Size**: Approximately 50-100KB for 500 persons (uncompressed)
3. **Caching**: Response is cacheable (no dynamic user-specific data)

### Stability

1. **Schema Stability**: Adding new optional fields is backward-compatible
2. **Field Order**: No guaranteed field order in JSON objects
3. **Array Order**: No guaranteed order of persons in array (unordered list)

## Versioning

**Version**: 1.0 (initial implementation)

**Future Changes**:
- Adding optional fields (e.g., `email`, `phone`) is backward-compatible
- Removing fields or changing field types would require API version bump
- Adding query parameters for filtering/pagination is backward-compatible

## Security Considerations

### This Iteration

- **No Authentication**: Endpoint is public (no auth required)
- **Read-Only**: No mutation capabilities
- **Personal Data**: Contains personal information (names, organization) - handle per GDPR

### Future Considerations

- Add authentication/authorization if directory becomes restricted
- Add CORS headers if frontend hosted on different domain
- Consider data access logging for audit purposes

## Testing Requirements

### Contract Tests

Verify response structure matches schema:

```typescript
describe('GET /api/people contract', () => {
  it('should return 200 with array of persons', async () => {
    const response = await fetch('/api/people');
    expect(response.status).toBe(200);
    
    const body = await response.json();
    expect(body).toHaveProperty('people');
    expect(Array.isArray(body.people)).toBe(true);
  });

  it('should return persons with all required fields', async () => {
    const response = await fetch('/api/people');
    const body = await response.json();
    
    const person = body.people[0];
    expect(person).toHaveProperty('uid');
    expect(person).toHaveProperty('quadri');
    expect(person).toHaveProperty('nom');
    expect(person).toHaveProperty('prenom');
    expect(person).toHaveProperty('dateEntree');
    expect(person).toHaveProperty('organisation');
    expect(person).toHaveProperty('manager');
    expect(person).toHaveProperty('photoFilename');
  });

  it('should resolve manager references or set to null', async () => {
    const response = await fetch('/api/people');
    const body = await response.json();
    
    const personWithManager = body.people.find(p => p.manager !== null);
    if (personWithManager) {
      expect(personWithManager.manager).toHaveProperty('uid');
      expect(personWithManager.manager).toHaveProperty('nom');
      expect(personWithManager.manager).toHaveProperty('prenom');
    }
  });
});
```

### Integration Tests

- Test successful data retrieval from JSON file
- Test error handling when JSON file is missing/corrupted
- Test manager reference resolution
- Test response time meets performance targets

## Client Usage Example

### TypeScript Client

```typescript
interface Person {
  uid: number;
  quadri: string;
  nom: string;
  prenom: string;
  dateEntree: string;
  organisation: string;
  manager: PersonReference | null;
  photoFilename: string;
}

interface PersonReference {
  uid: number;
  nom: string;
  prenom: string;
}

async function fetchAllPeople(): Promise<Person[]> {
  const response = await fetch('/api/people');
  
  if (!response.ok) {
    throw new Error(`Failed to fetch people: ${response.statusText}`);
  }
  
  const body = await response.json();
  return body.people;
}

// Usage
try {
  const people = await fetchAllPeople();
  console.log(`Loaded ${people.length} persons`);
} catch (error) {
  console.error('Error loading directory:', error);
}
```

## Change Log

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-03-19 | Initial contract definition for person search feature |
