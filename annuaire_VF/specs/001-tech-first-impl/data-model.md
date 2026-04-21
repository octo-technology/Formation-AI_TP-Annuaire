# Data Model

**Feature**: Technical Foundation & Minimal Runnable MVP  
**Date**: 2026-03-19  
**Context**: Data structures for health check endpoint and frontend state

## Overview

This feature has minimal data requirements since there is no persistent storage. The data model consists of:

1. **Health Status** - Backend response structure for health check
2. **Frontend State** - Client-side state for managing UI

---

## Backend Data Structures

### Health Status Response

**Purpose**: Represents the operational status of the backend service

**Structure** (TypeScript):

```typescript
interface HealthResponse {
  status: 'healthy' | 'unhealthy';
  timestamp: string;  // ISO 8601 format
  message?: string;   // Optional human-readable message
}
```

**Fields**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `status` | `'healthy' \| 'unhealthy'` | Yes | Current backend health status |
| `timestamp` | `string` | Yes | ISO 8601 timestamp when health was checked |
| `message` | `string` | No | Optional descriptive message about the health state |

**Example Response** (healthy):

```json
{
  "status": "healthy",
  "timestamp": "2026-03-19T10:30:45.123Z",
  "message": "Backend service is running"
}
```

**Example Response** (unhealthy):

```json
{
  "status": "unhealthy",
  "timestamp": "2026-03-19T10:30:45.123Z",
  "message": "Service degraded: Database connection failed"
}
```

**Validation Rules**:
- `status` MUST be either "healthy" or "unhealthy" (no other values)
- `timestamp` MUST be a valid ISO 8601 date-time string
- `message` MAY be omitted; if present, MUST be a non-empty string

**State Transitions**: 
- For this MVP, status is always "healthy" (no failure conditions implemented)
- Future versions may include actual health checks (database connectivity, memory usage, etc.)

---

## Frontend Data Structures

### Landing Page State

**Purpose**: Manages the state of the landing page UI

**Structure** (TypeScript):

```typescript
interface LandingPageState {
  backendAvailable: boolean;
  isCheckingHealth: boolean;
  lastHealthCheck: Date | null;
  error: string | null;
}
```

**Fields**:

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `backendAvailable` | `boolean` | `false` | Whether the backend health check succeeded |
| `isCheckingHealth` | `boolean` | `false` | Whether a health check is currently in progress |
| `lastHealthCheck` | `Date \| null` | `null` | Timestamp of the last successful health check |
| `error` | `string \| null` | `null` | Error message if health check failed |

**State Transitions**:

```
Initial State → Checking Health → Backend Available (success)
                               → Backend Unavailable (failure)
                               
                               (poll every 3-5 seconds)
```

**Derived State**:

```typescript
interface DerivedState {
  buttonEnabled: boolean;  // Computed from backendAvailable
}

// Derivation:
const buttonEnabled = state.backendAvailable;
```

---

## Type Definitions

### Shared Types (for consistency between backend and frontend)

**File**: `backend/src/types/health.ts` and `frontend/src/types/health.ts`

```typescript
// Health status enum
export type HealthStatus = 'healthy' | 'unhealthy';

// Backend health response
export interface HealthResponse {
  status: HealthStatus;
  timestamp: string;
  message?: string;
}

// Type guard for validating health response
export function isHealthResponse(obj: any): obj is HealthResponse {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    ('status' in obj) &&
    (obj.status === 'healthy' || obj.status === 'unhealthy') &&
    ('timestamp' in obj) &&
    typeof obj.timestamp === 'string'
  );
}
```

---

## Data Flow

### Health Check Request Flow

```
1. Frontend Timer Triggers (every 3-5 seconds)
   ↓
2. Frontend calls GET /api/health
   ↓
3. Vite proxy forwards to http://localhost:3001/api/health
   ↓
4. Backend Express handler responds with HealthResponse
   ↓
5. Frontend receives response
   ↓
6. Frontend updates LandingPageState
   ↓
7. React re-renders (button enabled/disabled)
```

### Error Handling Flow

```
1. Frontend calls GET /api/health
   ↓
2. Request fails (network error, timeout, backend down)
   ↓
3. Frontend catch block captures error
   ↓
4. Frontend sets backendAvailable = false
   ↓
5. Button becomes disabled
   ↓
6. Error state displayed (optional: show error message to user)
```

---

## Data Validation

### Backend Validation

**On outgoing responses**:
- Ensure `status` is always 'healthy' or 'unhealthy'
- Ensure `timestamp` is always a valid ISO 8601 string
- Use type guards to validate response structure in tests

**Example validation** (backend):

```typescript
function createHealthResponse(): HealthResponse {
  return {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    message: 'Backend service is running',
  };
}
```

### Frontend Validation

**On incoming responses**:
- Validate response structure matches `HealthResponse` interface
- Handle malformed responses gracefully
- Treat invalid responses as "backend unavailable"

**Example validation** (frontend):

```typescript
async function checkHealth(): Promise<boolean> {
  try {
    const response = await fetch('/api/health');
    if (!response.ok) return false;
    
    const data = await response.json();
    
    // Validate structure
    if (!isHealthResponse(data)) {
      console.error('Invalid health response structure');
      return false;
    }
    
    // Check status
    return data.status === 'healthy';
  } catch (error) {
    console.error('Health check failed:', error);
    return false;
  }
}
```

---

## No Persistent Storage

**Important**: This MVP has NO database or persistent storage.

- Health status is computed on-the-fly (always returns "healthy")
- No data is stored between requests
- No database schema required
- No migrations required
- Stateless backend (can be stopped/restarted without data loss)

**Future Considerations**: When adding contact CRUD functionality in future features, will need:
- Database (SQLite, PostgreSQL, etc.)
- Contact entity with fields (name, first name, email, phone)
- Database migrations
- Data validation and constraints

---

## Data Relationships

**None** - This feature has no relational data. Health status is independent and ephemeral.

---

## Storage Considerations

### Backend
- **No persistence**: Health status is computed on-demand
- **No caching**: Each request recomputes health (trivial computation)
- **No sessions**: Stateless API

### Frontend
- **React state**: Ephemeral UI state (reset on page reload)
- **No local storage**: No need to persist health check results
- **No cookies**: No session or authentication

---

## Performance Implications

**Backend**:
- Health check endpoint is trivial (no I/O operations)
- Response time: < 5ms typical
- Can handle thousands of requests per second

**Frontend**:
- Polling every 3-5 seconds is negligible network overhead
- State updates trigger minimal React re-renders (single component)
- JSON parsing is fast (< 1ms)

---

## Alignment with Requirements

| Requirement | Coverage |
|-------------|----------|
| FR-002: Health check returns HTTP 200 | ✅ HealthResponse structure supports this |
| FR-003: Health check includes JSON payload | ✅ HealthResponse is JSON-serializable |
| FR-009: Button enabled when backend healthy | ✅ LandingPageState.backendAvailable controls button |
| FR-010: Button disabled when backend fails | ✅ LandingPageState.backendAvailable=false disables button |

---

## Summary

This data model is intentionally minimal:
- **Backend**: Single response structure (`HealthResponse`)
- **Frontend**: Single state structure (`LandingPageState`)
- **No database**: Completely stateless
- **No complexity**: Aligns with Constitution Principle V (Simplicity)

The simplicity of this data model validates that this feature is appropriately scoped for a technical foundation MVP.
