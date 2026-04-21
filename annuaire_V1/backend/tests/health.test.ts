/**
 * Health Check Endpoint Tests
 * 
 * Tests for GET /api/health endpoint
 * 
 * These tests follow TDD methodology:
 * 1. Write tests FIRST (these will FAIL initially)
 * 2. Implement the endpoint (tests turn GREEN)
 * 3. Refactor if needed
 * 
 * Test coverage for FR-001, FR-002, FR-003, FR-004
 */

import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../src/server';

/**
 * T017: GET /api/health returns 200 status
 * Validates: FR-001 (Health endpoint exists)
 */
describe('GET /api/health', () => {
  it('T017: should return 200 status code', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
  });

  /**
   * T018: Response Content-Type is application/json
   * Validates: FR-002 (Response is JSON)
   */
  it('T018: should return Content-Type application/json', async () => {
    const response = await request(app).get('/api/health');
    expect(response.headers['content-type']).toMatch(/application\/json/);
  });

  /**
   * T019: Response body contains status='healthy' and timestamp
   * Validates: FR-003 (Response has required fields)
   */
  it('T019: should return status=healthy and timestamp', async () => {
    const response = await request(app).get('/api/health');
    expect(response.body).toHaveProperty('status', 'healthy');
    expect(response.body).toHaveProperty('timestamp');
    expect(typeof response.body.timestamp).toBe('string');
  });

  /**
   * T020: Timestamp is valid ISO 8601 format
   * Validates: FR-004 (Timestamp format)
   */
  it('T020: should return timestamp in ISO 8601 format', async () => {
    const response = await request(app).get('/api/health');
    const timestamp = response.body.timestamp;
    
    // Validate ISO 8601 format
    const date = new Date(timestamp);
    expect(date.toISOString()).toBe(timestamp);
    expect(isNaN(date.getTime())).toBe(false);
  });

  /**
   * T021: Response time is < 500ms
   * Validates: FR-018 (Performance requirement)
   */
  it('T021: should respond in less than 500ms', async () => {
    const startTime = Date.now();
    await request(app).get('/api/health');
    const duration = Date.now() - startTime;
    
    expect(duration).toBeLessThan(500);
  });

  /**
   * T022: Multiple concurrent requests all succeed
   * Validates: FR-019 (Concurrency handling)
   */
  it('T022: should handle multiple concurrent requests', async () => {
    const requests = Array(10)
      .fill(null)
      .map(() => request(app).get('/api/health'));
    
    const responses = await Promise.all(requests);
    
    responses.forEach(response => {
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('healthy');
      expect(response.body.timestamp).toBeDefined();
    });
  });
});

/**
 * Additional validation tests for HealthResponse type guards
 */
describe('HealthResponse type validation', () => {
  it('should validate correct HealthResponse objects', async () => {
    const { isHealthResponse } = await import('../src/types/health');
    
    const validResponse = {
      status: 'healthy' as const,
      timestamp: new Date().toISOString(),
    };
    
    expect(isHealthResponse(validResponse)).toBe(true);
  });

  it('should reject invalid HealthResponse objects', async () => {
    const { isHealthResponse } = await import('../src/types/health');
    
    const invalidResponse = {
      status: 'bad-status',
      timestamp: 'not-a-date',
    };
    
    expect(isHealthResponse(invalidResponse)).toBe(false);
  });
});
