import { test, expect } from '@playwright/test';
import { LandingPage } from '../pages/landing.page';
import { SearchPage } from '../pages/search.page';
import { DetailPage } from '../pages/detail.page';

/**
 * Main Flow E2E Test
 * 
 * Tests the complete user journey from landing page through search to person detail view.
 * 
 * Flow:
 * 1. User arrives on landing page
 * 2. Clicks CTA button to access directory
 * 3. Types 2 characters to search
 * 4. Clicks on first person in results
 * 5. Views person details
 * 
 * Success Criteria:
 * - All checkpoints verified independently
 * - Test completes in <30 seconds
 * - No flaky behavior (deterministic results)
 */
test.describe('Main User Flow', () => {
  
  test('should complete full flow from landing to person detail', async ({ page }) => {
    // Checkpoint 1: Landing page loads with all expected elements
    const landingPage = new LandingPage(page);
    await landingPage.navigate();
    
    // Verify landing page is fully loaded
    await landingPage.expectToBeVisible();
    await landingPage.expectImageVisible();
    
    // Button should be enabled (backend is available)
    // Note: This may take a few seconds for health check to complete
    await landingPage.expectButtonEnabled();
    
    // Checkpoint 2: Button click transitions to search page
    await landingPage.clickCTA();
    
    // Verify we're now on the search page
    const searchPage = new SearchPage(page);
    await searchPage.expectToBeVisible();
    await searchPage.expectSearchInputVisible();
    
    // Checkpoint 3: Type 2 characters triggers search and displays results
    await searchPage.typeQuery('al');
    
    // Verify results are displayed
    await searchPage.expectHasResults();
    
    // Get the count for reporting
    const resultCount = await searchPage.getResultCount();
    console.log(`Found ${resultCount} results for query "al"`);
    
    // Checkpoint 4: Click first result opens detail view
    await searchPage.selectFirstResult();
    
    // Verify person card (detail view) is visible
    await searchPage.expectPersonCardVisible();
    
    // Checkpoint 5: All person fields visible in detail view
    const detailPage = new DetailPage(page);
    await detailPage.expectAllFieldsVisible();
    
    // Verify we have valid data
    const personData = await detailPage.getPersonData();
    console.log('Person details:', personData);
    
    // Basic validation - ensure key fields are not empty
    expect(personData.name.trim()).not.toBe('');
    expect(personData.uid.trim()).not.toBe('');
    expect(personData.organisation.trim()).not.toBe('');
    expect(personData.quadri.trim()).not.toBe('');
  });

  test('should verify each checkpoint independently', async ({ page }) => {
    // This test breaks down each checkpoint with explicit assertions
    // to make debugging easier when something fails
    
    const landingPage = new LandingPage(page);
    const searchPage = new SearchPage(page);
    const detailPage = new DetailPage(page);
    
    // Checkpoint 1: Landing page loads
    await test.step('Checkpoint 1: Navigate to landing page and verify elements', async () => {
      await landingPage.navigate();
      await expect(landingPage.heroImage).toBeVisible();
      await expect(landingPage.title).toBeVisible();
      await expect(landingPage.ctaButton).toBeVisible();
      // Wait for backend to be available (button becomes enabled)
      await expect(landingPage.ctaButton).toBeEnabled({ timeout: 15000 });
    });
    
    // Checkpoint 2: Navigate to search page
    await test.step('Checkpoint 2: Click CTA button and navigate to search', async () => {
      await landingPage.clickCTA();
      await expect(page).toHaveURL(/\/search/);
      await expect(searchPage.searchInput).toBeVisible();
      // Note: person list only appears after typing (dropdown behavior)
    });
    
    // Checkpoint 3: Search with 2 characters
    await test.step('Checkpoint 3: Type 2 characters and verify results appear', async () => {
      await searchPage.typeQuery('jo');
      
      // Verify we have results
      const count = await searchPage.getResultCount();
      expect(count).toBeGreaterThan(0);
      
      // Verify the person list (dropdown) is now visible with results
      await expect(searchPage.personList).toBeVisible();
    });
    
    // Checkpoint 4: Select first person
    await test.step('Checkpoint 4: Click first result and verify detail view opens', async () => {
      await searchPage.selectFirstResult();
      
      // Verify person card appears
      await expect(detailPage.personCard).toBeVisible();
      await expect(detailPage.personName).toBeVisible();
    });
    
    // Checkpoint 5: Verify all detail fields
    await test.step('Checkpoint 5: Verify all person fields are visible and valid', async () => {
      // Check each field individually for detailed error reporting
      await expect(detailPage.personName).toBeVisible();
      await expect(detailPage.personUID).toBeVisible();
      await expect(detailPage.personOrganisation).toBeVisible();
      await expect(detailPage.personDateEntree).toBeVisible();
      await expect(detailPage.personManager).toBeVisible();
      await expect(detailPage.personQuadri).toBeVisible();
      
      // Verify data is not empty
      const name = await detailPage.personName.textContent();
      expect(name?.trim()).not.toBe('');
      
      const uid = await detailPage.personUID.textContent();
      expect(uid?.trim()).not.toBe('');
    });
  });
});
