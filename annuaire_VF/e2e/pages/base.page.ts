import { Page } from '@playwright/test';

/**
 * BasePage - Abstract base class for all Page Object Model classes
 * 
 * Provides common functionality for page interactions:
 * - Page navigation and load waiting
 * - Common assertions
 * - Shared utilities
 * 
 * All concrete page objects should extend this class.
 */
export abstract class BasePage {
  /**
   * Constructor
   * @param page - Playwright Page instance
   */
  constructor(protected page: Page) {}

  /**
   * Wait for the page to fully load
   * 
   * Waits for the DOM content to be loaded and parsed.
   * Override in subclasses if additional waiting logic is needed.
   */
  async waitForLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Check if the page is loaded
   * 
   * @returns true if page is in a loaded state
   */
  async isLoaded(): Promise<boolean> {
    try {
      await this.page.waitForLoadState('domcontentloaded', { timeout: 1000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Common assertion to verify page is visible
   * 
   * Checks that the page has loaded and is in a visible state.
   * Override in subclasses to add page-specific visibility checks.
   */
  async expectToBeVisible(): Promise<void> {
    await this.waitForLoad();
    // Subclasses should override to add specific element visibility checks
  }

  /**
   * Navigate to a specific URL
   * @param url - URL to navigate to (absolute or relative to baseURL)
   */
  protected async goto(url: string): Promise<void> {
    await this.page.goto(url);
    await this.waitForLoad();
  }

  /**
   * Wait for network idle state
   * 
   * Useful when waiting for async operations to complete.
   * Use sparingly - prefer waiting for specific responses when possible.
   */
  protected async waitForNetworkIdle(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }
}
