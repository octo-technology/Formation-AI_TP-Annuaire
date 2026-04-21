/**
 * Health Check Types for Frontend
 * 
 * Type definitions for health check API responses
 * Must match backend types in backend/src/types/health.ts
 */

/**
 * Health response interface
 * Returned by GET /api/health endpoint
 */
export interface HealthResponse {
  /** Current backend health status */
  status: 'healthy' | 'unhealthy';
  
  /** ISO 8601 timestamp when health was checked */
  timestamp: string;
  
  /** Optional human-readable message about the health state */
  message?: string;
}

/**
 * Type guard to validate HealthResponse objects
 * 
 * @param obj - Object to validate
 * @returns true if obj is a valid HealthResponse
 */
export function isHealthResponse(obj: unknown): obj is HealthResponse {
  if (!obj || typeof obj !== 'object') {
    return false;
  }

  const response = obj as Record<string, unknown>;

  // Check status field
  if (response.status !== 'healthy' && response.status !== 'unhealthy') {
    return false;
  }

  // Check timestamp field
  if (typeof response.timestamp !== 'string') {
    return false;
  }

  // Validate ISO 8601 format
  const date = new Date(response.timestamp);
  if (isNaN(date.getTime())) {
    return false;
  }

  // Check optional message field
  if ('message' in response && typeof response.message !== 'string') {
    return false;
  }

  return true;
}

/**
 * Landing page state interface
 * Manages UI state for the landing page
 */
export interface LandingPageState {
  /** Whether the backend health check succeeded */
  backendAvailable: boolean;
  
  /** Whether a health check is currently in progress */
  isCheckingHealth: boolean;
  
  /** Timestamp of the last successful health check */
  lastHealthCheck: Date | null;
  
  /** Error message if health check failed */
  error: string | null;
}
