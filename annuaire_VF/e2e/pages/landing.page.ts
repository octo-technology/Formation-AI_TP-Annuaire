import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * LandingPage - Page Object for the Landing Page
 * 
 * Encapsulates interactions with the application's landing page.
 * 
 * Elements:
 * - Hero image
 * - CTA button ("accéder à l'annuaire")
 * 
 * Actions:
 * - Navigate to landing page
 * - Click CTA button to go to search page
 * - Check backend availability status
 */
export class LandingPage extends BasePage {
  /**
   * Locators - Using getters for lazy evaluation
   */

  /** Hero/landing image */
  get heroImage(): Locator {
    return this.page.getByTestId('landing-image');
  }

  /** Main call-to-action button */
  get ctaButton(): Locator {
    return this.page.getByTestId('landing-cta-button');
  }

  /** Page title */
  get title(): Locator {
    return this.page.getByTestId('landing-title');
  }

  /**
   * Actions
   */

  /**
   * Navigate to the landing page
   */
  async navigate(): Promise<void> {
    await this.goto('/');
  }

  /**
   * Click the CTA button to navigate to search page
   * Waits for navigation and search page to load
   */
  async clickCTA(): Promise<void> {
    // Wait for navigation to complete
    await Promise.all([
      this.page.waitForURL('**/search', { timeout: 10000 }),
      this.ctaButton.click(),
    ]);
    
    // Additional wait for page to stabilize
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  /**
   * Check if backend is available
   * This checks the button's enabled state
   * @returns true if button is enabled (backend available)
   */
  async isBackendAvailable(): Promise<boolean> {
    return await this.ctaButton.isEnabled();
  }

  /**
   * Assertions
   */

  /**
   * Expect the hero image to be visible
   */
  async expectImageVisible(): Promise<void> {
    await expect(this.heroImage).toBeVisible();
  }

  /**
   * Expect the CTA button to be enabled
   */
  async expectButtonEnabled(): Promise<void> {
    await expect(this.ctaButton).toBeEnabled();
  }

  /**
   * Expect the CTA button to be disabled
   */
  async expectButtonDisabled(): Promise<void> {
    await expect(this.ctaButton).toBeDisabled();
  }

  /**
   * Expect the landing page title to be visible
   */
  async expectTitleVisible(): Promise<void> {
    await expect(this.title).toBeVisible();
  }

  /**
   * Override: Verify landing page is visible
   */
  async expectToBeVisible(): Promise<void> {
    await super.expectToBeVisible();
    await this.expectImageVisible();
    await this.expectTitleVisible();
  }
}
