/**
 * Health Check Types for Backend
 * 
 * Type definitions and validation for health check endpoint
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
 * Create a health response object
 * 
 * @param status - Health status ('healthy' or 'unhealthy')
 * @param message - Optional message
 * @returns Valid HealthResponse object
 */
export function createHealthResponse(
  status: 'healthy' | 'unhealthy' = 'healthy',
  message?: string
): HealthResponse {
  return {
    status,
    timestamp: new Date().toISOString(),
    ...(message && { message }),
  };
}
