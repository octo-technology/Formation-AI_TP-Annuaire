import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Configuration for E2E Testing
 * 
 * See https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  // Test directory
  testDir: './e2e/tests',
  
  // Timeout for each test (30 seconds)
  timeout: 30000,
  
  // Run tests serially to avoid port conflicts
  fullyParallel: false,
  
  // No retries - tests must be deterministic
  retries: 0,
  
  // Single worker to prevent race conditions
  workers: 1,
  
  // Reporter configuration
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['list']
  ],
  
  // Shared settings for all tests
  use: {
    // Base URL for navigation
    baseURL: 'http://localhost:5173',
    
    // Capture screenshot only on failure
    screenshot: 'only-on-failure',
    
    // Record trace only on failure
    trace: 'retain-on-failure',
    
    // Video recording only on failure
    video: 'retain-on-failure',
  },
  
  // Browser projects to run tests against
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Uncomment to test on Firefox
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
  ],
  
  // Development server configuration
  webServer: {
    // Command to start both frontend and backend servers
    command: './start-dev.sh',
    
    // URL to wait for before running tests
    url: 'http://localhost:5173',
    
    // Reuse existing server if already running (for local development)
    reuseExistingServer: !process.env.CI,
    
    // Maximum time to wait for server to start (2 minutes)
    timeout: 120000,
    
    // Standard output handling
    stdout: 'pipe',
    stderr: 'pipe',
  },
});
