/**
 * Health Check Service Tests
 * 
 * Tests for the health check service that polls /api/health
 * 
 * These tests follow TDD methodology:
 * 1. Write tests FIRST (these will FAIL initially)
 * 2. Implement the service (tests turn GREEN)
 * 3. Refactor if needed
 * 
 * Test coverage for FR-012, FR-013, FR-014
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { checkHealth } from '../src/services/healthCheck';

/**
 * T035: healthCheck service calls /api/health and parses response
 * Validates: FR-012 (Health check polling)
 */
describe('Health Check Service', () => {
  beforeEach(() => {
    // Reset fetch mock before each test
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('T035: should call /api/health and return true when backend is healthy', async () => {
    // Mock successful fetch response
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        status: 'healthy',
        timestamp: new Date().toISOString(),
      }),
    } as Response);
    
    const result = await checkHealth();
    
    expect(fetch).toHaveBeenCalledWith('/api/health');
    expect(result).toBe(true);
  });

  /**
   * T036: healthCheck service returns false on network error
   * Validates: FR-013 (Error handling)
   */
  it('T036: should return false when network error occurs', async () => {
    // Mock fetch to reject (network error)
    global.fetch = vi.fn().mockRejectedValue(new Error('Network error'));
    
    const result = await checkHealth();
    
    expect(fetch).toHaveBeenCalledWith('/api/health');
    expect(result).toBe(false);
  });

  it('should return false when response is not ok', async () => {
    // Mock failed fetch response (e.g., 500 error)
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);
    
    const result = await checkHealth();
    
    expect(fetch).toHaveBeenCalledWith('/api/health');
    expect(result).toBe(false);
  });

  it('should return false when response status is not "healthy"', async () => {
    // Mock unhealthy response
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
      }),
    } as Response);
    
    const result = await checkHealth();
    
    expect(fetch).toHaveBeenCalledWith('/api/health');
    expect(result).toBe(false);
  });
});
