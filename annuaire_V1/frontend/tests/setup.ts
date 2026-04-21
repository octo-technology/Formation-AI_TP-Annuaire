/**
 * Vitest + React Testing Library Setup for Frontend
 * 
 * Configuration and utilities for frontend testing
 * Loaded automatically by Vitest before each test file
 */

import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

/**
 * Cleanup after each test
 * This unmounts React components and cleans up the DOM
 */
afterEach(() => {
  cleanup();
});

/**
 * Custom matchers for Testing Library
 * These are available globally in all tests
 */

// Extend Vitest expect with Testing Library matchers
import '@testing-library/jest-dom/vitest';

/**
 * Mock window.alert for tests
 * Store alert calls in an array for assertions
 */
export const alertMock = vi.fn();
global.alert = alertMock;

/**
 * Reset alert mock before each test
 */
beforeEach(() => {
  alertMock.mockClear();
});

/**
 * Test utilities
 */

/**
 * Sleep helper for async tests
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Mock fetch response helper
 */
export const mockFetchResponse = (data: unknown, ok = true, status = 200) => {
  return {
    ok,
    status,
    json: async () => data,
    text: async () => JSON.stringify(data),
  } as Response;
};

/**
 * Setup fetch mock for health check tests
 */
export const mockHealthCheckSuccess = () => {
  global.fetch = vi.fn().mockResolvedValue(
    mockFetchResponse({
      status: 'healthy',
      timestamp: new Date().toISOString(),
    })
  );
};

/**
 * Setup fetch mock for failed health check
 */
export const mockHealthCheckFailure = () => {
  global.fetch = vi.fn().mockRejectedValue(new Error('Network error'));
};
