# API Contract: Health Check Endpoint

**Feature**: Technical Foundation & Minimal Runnable MVP  
**Endpoint**: `GET /api/health`  
**Version**: 1.0  
**Date**: 2026-03-19

## Overview

The health check endpoint provides a simple mechanism to verify that the backend service is operational. It returns a JSON response indicating the current health status of the service.

---

## Endpoint Specification

### Request

**HTTP Method**: `GET`

**URL**: `/api/health`

**Full URL** (development):
- Direct backend: `http://localhost:3001/api/health`
- Via frontend proxy: `http://localhost:5173/api/health` (proxied to backend)

**Headers**: None required

**Query Parameters**: None

**Request Body**: None (GET request)

**Authentication**: None required (public endpoint)

---

### Response

#### Success Response (200 OK)

**Status Code**: `200 OK`

**Content-Type**: `application/json`

**Body Structure**:

```json
{
  "status": "healthy",
  "timestamp": "2026-03-19T10:30:45.123Z",
  "message": "Backend service is running"
}
```

**Response Schema** (TypeScript):

```typescript
interface HealthResponse {
  status: 'healthy' | 'unhealthy';
  timestamp: string;        // ISO 8601 format
  message?: string;         // Optional
}
```

**Field Descriptions**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `status` | `string` | Yes | Current health status. Must be either `"healthy"` or `"unhealthy"` |
| `timestamp` | `string` | Yes | ISO 8601 timestamp indicating when the health check was performed |
| `message` | `string` | No | Human-readable message providing additional context about the health status |

**Constraints**:
- `status` MUST be one of: `"healthy"` or `"unhealthy"`
- `timestamp` MUST be a valid ISO 8601 date-time string (e.g., `"2026-03-19T10:30:45.123Z"`)
- `message` MAY be omitted; if present, SHOULD be a non-empty string

---

#### Error Responses

##### Service Unavailable (503)

**When**: Backend service is down or cannot respond

**Status Code**: `503 Service Unavailable`

**Body**: (May be empty or contain general error message)

**Note**: In this MVP, backend always returns 200 when running. 503 would only occur if backend is completely down (cannot be reached).

##### Internal Server Error (500)

**When**: Unexpected error occurred while generating health response

**Status Code**: `500 Internal Server Error`

**Body Structure**:

```json
{
  "error": "Internal server error",
  "message": "An unexpected error occurred while checking health"
}
```

**Note**: Should not occur in MVP (health check has no complex logic).

---

## Examples

### Example 1: Successful Health Check

**Request**:
```http
GET /api/health HTTP/1.1
Host: localhost:3001
```

**Response**:
```http
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 92

{
  "status": "healthy",
  "timestamp": "2026-03-19T14:23:17.456Z",
  "message": "Backend service is running"
}
```

---

### Example 2: Health Check with Minimal Response

**Request**:
```http
GET /api/health HTTP/1.1
Host: localhost:3001
```

**Response**:
```http
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 65

{
  "status": "healthy",
  "timestamp": "2026-03-19T14:23:17.456Z"
}
```

*(Note: `message` field is optional)*

---

### Example 3: Backend Unavailable (Frontend Perspective)

**Request** (from frontend):
```javascript
const response = await fetch('/api/health');
```

**Result**: 
- If backend is down: `fetch()` throws network error
- Frontend catches error and treats as "backend unavailable"
- Button becomes disabled

---

## Client Usage

### JavaScript/TypeScript (Frontend)

#### Using fetch API:

```typescript
interface HealthResponse {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  message?: string;
}

async function checkBackendHealth(): Promise<boolean> {
  try {
    const response = await fetch('/api/health');
    
    if (!response.ok) {
      console.error(`Health check failed with status: ${response.status}`);
      return false;
    }
    
    const data: HealthResponse = await response.json();
    
    // Validate response structure
    if (!data.status || !data.timestamp) {
      console.error('Invalid health response structure');
      return false;
    }
    
    return data.status === 'healthy';
  } catch (error) {
    console.error('Health check request failed:', error);
    return false;
  }
}
```

#### With periodic polling:

```typescript
function startHealthCheckPolling(intervalMs: number = 3000) {
  const checkHealth = async () => {
    const isHealthy = await checkBackendHealth();
    updateButtonState(isHealthy);
  };
  
  // Initial check
  checkHealth();
  
  // Periodic polling
  return setInterval(checkHealth, intervalMs);
}

// Usage
const pollInterval = startHealthCheckPolling(3000); // Every 3 seconds

// Cleanup when component unmounts
clearInterval(pollInterval);
```

---

## Backend Implementation Contract

### Endpoint Requirements

The backend implementation MUST:

1. **Always respond with HTTP 200** when server is running
2. **Return valid JSON** with required fields (`status`, `timestamp`)
3. **Set correct Content-Type**: `application/json`
4. **Generate current timestamp** in ISO 8601 format
5. **Respond within 500ms** under normal conditions (per requirement FR-004)

### Implementation Example (Express + TypeScript):

```typescript
import express, { Request, Response } from 'express';

const router = express.Router();

interface HealthResponse {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  message?: string;
}

router.get('/health', (req: Request, res: Response) => {
  const healthResponse: HealthResponse = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    message: 'Backend service is running',
  };
  
  res.status(200).json(healthResponse);
});

export default router;
```

---

## Testing Contract

### Backend Tests

Health check endpoint MUST have tests verifying:

1. ✅ Returns HTTP 200 status
2. ✅ Response Content-Type is `application/json`
3. ✅ Response body contains required fields (`status`, `timestamp`)
4. ✅ `status` field is either "healthy" or "unhealthy"
5. ✅ `timestamp` is a valid ISO 8601 string
6. ✅ Response time is < 500ms
7. ✅ Multiple concurrent requests all succeed

**Example test** (Vitest):

```typescript
import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/server';

describe('GET /api/health', () => {
  it('should return 200 and healthy status', async () => {
    const response = await request(app).get('/api/health');
    
    expect(response.status).toBe(200);
    expect(response.type).toBe('application/json');
    expect(response.body).toHaveProperty('status', 'healthy');
    expect(response.body).toHaveProperty('timestamp');
    expect(new Date(response.body.timestamp)).toBeInstanceOf(Date);
  });
  
  it('should respond within 500ms', async () => {
    const start = Date.now();
    await request(app).get('/api/health');
    const duration = Date.now() - start;
    
    expect(duration).toBeLessThan(500);
  });
});
```

### Frontend Tests

Frontend health check logic MUST have tests verifying:

1. ✅ Calls `/api/health` endpoint
2. ✅ Handles successful response (status=healthy → button enabled)
3. ✅ Handles unhealthy response (status=unhealthy → button disabled)
4. ✅ Handles network errors (fetch fails → button disabled)
5. ✅ Handles invalid JSON response (button disabled)
6. ✅ Updates button state correctly based on health status

---

## Versioning

**Current Version**: 1.0

**Compatibility Promise**:
- This contract is for MVP only
- Future versions may add additional fields (backward compatible)
- `status` and `timestamp` fields will remain required in all versions
- Field types will not change (breaking change would require new endpoint)

**Future Considerations**:
- May add `version` field to response
- May add `uptime` or `memory` metrics
- May add actual health checks (database connectivity, etc.)

---

## Performance Characteristics

**Response Time Targets** (per FR-004):
- Typical: < 50ms
- Maximum: < 500ms
- 99th percentile: < 100ms

**Throughput**:
- Can handle > 1000 requests/second (no I/O operations)

**Resource Usage**:
- Memory: < 1 MB per request
- CPU: Negligible (simple JSON serialization)

---

## Security Considerations

**Authentication**: None required
- Health check is public endpoint
- No sensitive information exposed
- Safe to call from any origin

**Rate Limiting**: Not implemented in MVP
- Frontend polls every 3-5 seconds (low frequency)
- Backend can handle high request volume
- May add rate limiting in production

**CORS**: Not applicable
- Frontend uses Vite proxy (same-origin to browser)
- Backend doesn't need CORS headers

---

## Alignment with Requirements

| Requirement | Fulfillment |
|-------------|-------------|
| FR-001: Backend service with health check endpoint | ✅ `GET /api/health` |
| FR-002: Returns HTTP 200 when operational | ✅ Status code 200 |
| FR-003: Includes JSON payload | ✅ HealthResponse JSON |
| FR-004: Responds within 1 second | ✅ Target < 500ms |
| FR-005: Supports CORS | ✅ Vite proxy eliminates CORS need |

---

## Summary

This contract defines a simple, robust health check endpoint that:
- ✅ Provides clear success/failure indication
- ✅ Includes timestamp for debugging
- ✅ Supports optional messages
- ✅ Has fast response time (< 500ms)
- ✅ Is fully testable
- ✅ Aligns with all functional requirements

The simplicity of this contract reflects the MVP nature of this feature and adherence to Constitution Principle V (Simplicity).
