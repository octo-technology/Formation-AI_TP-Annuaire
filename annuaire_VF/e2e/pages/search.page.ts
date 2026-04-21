import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { waitForAPIResponse } from '../fixtures/test-helpers';

/**
 * SearchPage - Page Object for the Search Page
 * 
 * Encapsulates interactions with the search page, including:
 * - Search input
 * - Search results list
 * - Person detail card (shown when a person is selected)
 * 
 * Elements:
 * - Search input field
 * - Results list
 * - Person cards/items
 * - Selected person detail view
 */
export class SearchPage extends BasePage {
  /**
   * Locators
   */

  /** Search input field */
  get searchInput(): Locator {
    return this.page.getByTestId('search-input');
  }

  /** Person list container */
  get personList(): Locator {
    return this.page.getByTestId('person-list');
  }

  /** All person items in the results list */
  get personItems(): Locator {
    return this.page.getByTestId('person-list-item');
  }

  /** First person in results */
  get firstPerson(): Locator {
    return this.personItems.first();
  }

  /** Results count text */
  get resultsCount(): Locator {
    return this.page.locator('.results-count');
  }

  /** Loading spinner */
  get loadingSpinner(): Locator {
    return this.page.locator('.loading-spinner');
  }

  /** Empty results message */
  get emptyMessage(): Locator {
    return this.page.locator('.person-list-empty');
  }

  /** Selected person card (detail view) */
  get personCard(): Locator {
    return this.page.getByTestId('person-card');
  }

  /** Person card name heading */
  get personCardName(): Locator {
    return this.page.getByTestId('person-card-name');
  }

  /** Person card UID field */
  get personCardUID(): Locator {
    return this.page.getByTestId('person-card-uid');
  }

  /** Person card organisation field */
  get personCardOrganisation(): Locator {
    return this.page.getByTestId('person-card-organisation');
  }

  /** Person card date field */
  get personCardDateEntree(): Locator {
    return this.page.getByTestId('person-card-date');
  }

  /** Person card manager field */
  get personCardManager(): Locator {
    return this.page.getByTestId('person-card-manager');
  }

  /**
   * Actions
   */

  /**
   * Navigate directly to the search page
   * Waits for page to load and initial API call to complete
   */
  async navigate(): Promise<void> {
    // Wait for the API response when page loads
    const responsePromise = waitForAPIResponse(this.page, '/api/people');
    
    await this.goto('/search');
    
    // Wait for initial data load
    await responsePromise;
    
    // Wait for loading spinner to disappear (if present)
    await this.page.waitForSelector('.loading-spinner', { state: 'hidden', timeout: 10000 }).catch(() => {
      // Spinner might not appear if data loads quickly
    });
    
    // Wait for search input to be visible
    await this.searchInput.waitFor({ state: 'visible', timeout: 10000 });
  }

  /**
   * Type in the search input
   * Note: Typing filters locally loaded data, no API call is made
   * @param query - Search query text
   */
  async typeQuery(query: string): Promise<void> {
    await this.searchInput.fill(query);
    
    // Give React a moment to filter and render results
    await this.page.waitForTimeout(200);
  }

  /**
   * Clear the search input
   */
  async clearQuery(): Promise<void> {
    await this.searchInput.clear();
  }

  /**
   * Select a person from results by index
   * @param index - Zero-based index of person to select
   */
  async selectResult(index: number): Promise<void> {
    await this.personItems.nth(index).click();
    // Wait for person card to appear
    await this.personCard.waitFor({ state: 'visible' });
  }

  /**
   * Select the first person in results
   */
  async selectFirstResult(): Promise<void> {
    await this.selectResult(0);
  }

  /**
   * Get the count of visible results
   * @returns Number of person items displayed
   */
  async getResultCount(): Promise<number> {
    return await this.personItems.count();
  }

  /**
   * Get the result count text
   * @returns Text like "5 personnes trouvées"
   */
  async getResultCountText(): Promise<string> {
    return await this.resultsCount.textContent() || '';
  }

  /**
   * Assertions
   */

  /**
   * Expect search input to be visible
   */
  async expectSearchInputVisible(): Promise<void> {
    await expect(this.searchInput).toBeVisible();
  }

  /**
   * Expect a specific number of results
   * @param count - Expected number of results
   */
  async expectResults(count: number): Promise<void> {
    await expect(this.personItems).toHaveCount(count);
  }

  /**
   * Expect at least one result
   */
  async expectHasResults(): Promise<void> {
    const count = await this.getResultCount();
    expect(count).toBeGreaterThan(0);
  }

  /**
   * Expect no results (empty state)
   */
  async expectNoResults(): Promise<void> {
    await expect(this.emptyMessage).toBeVisible();
  }

  /**
   * Expect results contain specific text
   * @param text - Text to search for in results
   */
  async expectResultsContainText(text: string): Promise<void> {
    await expect(this.personList).toContainText(text);
  }

  /**
   * Expect person card (detail view) to be visible
   */
  async expectPersonCardVisible(): Promise<void> {
    await expect(this.personCard).toBeVisible();
  }

  /**
   * Expect all person card fields to be visible
   */
  async expectAllPersonFieldsVisible(): Promise<void> {
    await expect(this.personCardName).toBeVisible();
    await expect(this.personCardUID).toBeVisible();
    await expect(this.personCardOrganisation).toBeVisible();
    await expect(this.personCardDateEntree).toBeVisible();
    await expect(this.personCardManager).toBeVisible();
  }

  /**
   * Override: Verify search page is visible
   */
  async expectToBeVisible(): Promise<void> {
    await super.expectToBeVisible();
    await this.expectSearchInputVisible();
    // Note: personList only appears after typing in search input (dropdown behavior)
  }
}
