/**
 * Health Check Service
 * 
 * Provides health check functionality to poll the backend API
 * and determine if backend services are available
 */

import { isHealthResponse } from '../types/health';

/**
 * Check if the backend is healthy
 * 
 * Calls GET /api/health and validates the response
 * 
 * @returns true if backend is healthy, false otherwise
 */
export async function checkHealth(): Promise<boolean> {
  try {
    const response = await fetch('/api/health');
    
    // Check if response is successful
    if (!response.ok) {
      console.warn(`Health check failed: HTTP ${response.status}`);
      return false;
    }
    
    // Parse JSON response
    const data = await response.json();
    
    // Validate response structure
    if (!isHealthResponse(data)) {
      console.warn('Health check response has invalid structure:', data);
      return false;
    }
    
    // Check if status is 'healthy'
    if (data.status !== 'healthy') {
      console.warn(`Backend is unhealthy: ${data.status}`);
      return false;
    }
    
    return true;
  } catch (error) {
    // Network error or other exception
    console.error('Health check failed:', error);
    return false;
  }
}
