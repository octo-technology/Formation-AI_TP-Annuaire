import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * DetailPage - Page Object for Person Detail View
 * 
 * Note: Currently the person detail is shown inline on the SearchPage
 * (as a PersonCard component). This class provides an abstraction layer
 * for interacting with the detail view, which may become a separate
 * page in future implementations.
 * 
 * Elements:
 * - Person name
 * - Person UID
 * - Organisation
 * - Date d'entrée
 * - Manager information
 */
export class DetailPage extends BasePage {
  /**
   * Locators
   */

  /** Person card container (detail view) */
  get personCard(): Locator {
    return this.page.getByTestId('person-card');
  }

  /** Person name heading */
  get personName(): Locator {
    return this.page.getByTestId('person-card-name');
  }

  /** Person UID */
  get personUID(): Locator {
    return this.page.getByTestId('person-card-uid');
  }

  /** Person organisation */
  get personOrganisation(): Locator {
    return this.page.getByTestId('person-card-organisation');
  }

  /** Person date of entry */
  get personDateEntree(): Locator {
    return this.page.getByTestId('person-card-date');
  }

  /** Person manager */
  get personManager(): Locator {
    return this.page.getByTestId('person-card-manager');
  }

  /** Person quadrigramme */
  get personQuadri(): Locator {
    return this.personCard.locator('.person-card-quadri');
  }

  /**
   * Actions
   */

  /**
   * Navigate directly to detail view
   * Note: Currently not implemented as a separate route
   * @param personId - Person identifier
   */
  async navigate(personId: string): Promise<void> {
    // This would be used if detail view becomes a separate page
    // For now, selection happens through SearchPage
    throw new Error('Direct navigation to detail view not implemented. Use SearchPage.selectResult() instead.');
  }

  /**
   * Get all person data displayed in the detail view
   * @returns Object with person data
   */
  async getPersonData(): Promise<{
    name: string;
    uid: string;
    organisation: string;
    dateEntree: string;
    manager: string;
    quadri: string;
  }> {
    return {
      name: (await this.personName.textContent()) || '',
      uid: (await this.personUID.textContent()) || '',
      organisation: (await this.personOrganisation.textContent()) || '',
      dateEntree: (await this.personDateEntree.textContent()) || '',
      manager: (await this.personManager.textContent()) || '',
      quadri: (await this.personQuadri.textContent()) || '',
    };
  }

  /**
   * Assertions
   */

  /**
   * Expect all fields to be visible
   */
  async expectAllFieldsVisible(): Promise<void> {
    await expect(this.personName).toBeVisible();
    await expect(this.personUID).toBeVisible();
    await expect(this.personOrganisation).toBeVisible();
    await expect(this.personDateEntree).toBeVisible();
    await expect(this.personManager).toBeVisible();
    await expect(this.personQuadri).toBeVisible();
  }

  /**
   * Expect person name to match
   * @param name - Expected name
   */
  async expectPersonName(name: string): Promise<void> {
    await expect(this.personName).toHaveText(name);
  }

  /**
   * Expect organisation field to be valid (non-empty)
   */
  async expectValidOrganisation(): Promise<void> {
    const org = await this.personOrganisation.textContent();
    expect(org).toBeTruthy();
    expect(org?.trim().length).toBeGreaterThan(0);
  }

  /**
   * Override: Verify detail view is visible
   */
  async expectToBeVisible(): Promise<void> {
    await super.expectToBeVisible();
    await expect(this.personCard).toBeVisible();
    await this.expectAllFieldsVisible();
  }
}
