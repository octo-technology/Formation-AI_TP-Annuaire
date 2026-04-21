import { Page, Response } from '@playwright/test';

/**
 * Test Helper Utilities
 * 
 * Shared utilities and fixtures for E2E tests.
 * These functions help avoid code duplication and improve test reliability.
 */

/**
 * Wait for a specific API response
 * 
 * @param page - Playwright Page instance
 * @param urlPattern - URL pattern to match (string or regex)
 * @param options - Optional configuration
 * @returns Promise that resolves with the matched Response
 * 
 * @example
 * ```typescript
 * await waitForAPIResponse(page, '/api/people');
 * await waitForAPIResponse(page, /\/api\/people/, { status: 200 });
 * ```
 */
export async function waitForAPIResponse(
  page: Page,
  urlPattern: string | RegExp,
  options?: {
    status?: number;
    method?: string;
    timeout?: number;
  }
): Promise<Response> {
  const { status = 200, method, timeout = 30000 } = options || {};

  return await page.waitForResponse(
    (response) => {
      // Check URL pattern
      const urlMatches =
        typeof urlPattern === 'string'
          ? response.url().includes(urlPattern)
          : urlPattern.test(response.url());

      if (!urlMatches) return false;

      // Check status code
      if (response.status() !== status) return false;

      // Check method if specified
      if (method && response.request().method() !== method) return false;

      return true;
    },
    { timeout }
  );
}

/**
 * Wait for multiple API responses
 * 
 * @param page - Playwright Page instance
 * @param urlPatterns - Array of URL patterns to wait for
 * @returns Promise that resolves when all responses are received
 * 
 * @example
 * ```typescript
 * await waitForMultipleAPIResponses(page, ['/api/people', '/api/health']);
 * ```
 */
export async function waitForMultipleAPIResponses(
  page: Page,
  urlPatterns: Array<string | RegExp>
): Promise<Response[]> {
  const responsePromises = urlPatterns.map((pattern) =>
    waitForAPIResponse(page, pattern)
  );
  return await Promise.all(responsePromises);
}

/**
 * Sleep for a specified duration
 * 
 * ⚠️ WARNING: Use this sparingly! Prefer waiting for specific conditions.
 * Only use when absolutely necessary (e.g., waiting for animations).
 * 
 * @param ms - Milliseconds to sleep
 * 
 * @example
 * ```typescript
 * await sleep(1000); // Sleep for 1 second
 * ```
 */
export async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Retry a function until it succeeds or times out
 * 
 * @param fn - Function to retry
 * @param options - Retry configuration
 * @returns Result of the function
 * 
 * @example
 * ```typescript
 * const element = await retry(
 *   () => page.locator('.dynamic-element').first(),
 *   { retries: 3, delay: 1000 }
 * );
 * ```
 */
export async function retry<T>(
  fn: () => Promise<T>,
  options?: {
    retries?: number;
    delay?: number;
  }
): Promise<T> {
  const { retries = 3, delay = 1000 } = options || {};
  let lastError: Error | undefined;

  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (i < retries - 1) {
        await sleep(delay);
      }
    }
  }

  throw lastError || new Error('Retry failed');
}

/**
 * Get current timestamp for test data
 * 
 * @returns ISO timestamp string
 */
export function getCurrentTimestamp(): string {
  return new Date().toISOString();
}

/**
 * Generate a random string for unique test data
 * 
 * @param length - Length of the random string
 * @returns Random string
 */
export function randomString(length: number = 10): string {
  return Math.random()
    .toString(36)
    .substring(2, 2 + length);
}
