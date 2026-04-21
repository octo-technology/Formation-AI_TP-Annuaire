/**
 * Vitest Test Setup for Backend
 * 
 * Configuration and utilities for backend testing
 * Loaded automatically by Vitest before each test file
 */

import { beforeAll, afterAll, afterEach } from 'vitest';

/**
 * Global test lifecycle hooks
 */

beforeAll(() => {
  // Set test environment variables
  process.env.NODE_ENV = 'test';
  
  // Suppress console output during tests (optional)
  // Comment out if you need to debug tests
  // global.console = {
  //   ...console,
  //   log: vi.fn(),
  //   debug: vi.fn(),
  //   info: vi.fn(),
  // };
});

afterAll(() => {
  // Cleanup global resources
});

afterEach(() => {
  // Reset mocks after each test
  // This ensures test isolation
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
 * Mock timestamp for consistent testing
 */
export const MOCK_TIMESTAMP = '2026-03-19T10:00:00.000Z';

/**
 * Create a mock Date constructor that returns a fixed timestamp
 */
export const mockDateNow = (timestamp: string = MOCK_TIMESTAMP): void => {
  const mockDate = new Date(timestamp);
  vi.useFakeTimers();
  vi.setSystemTime(mockDate);
};

/**
 * Restore real Date constructor
 */
export const restoreDateNow = (): void => {
  vi.useRealTimers();
};
