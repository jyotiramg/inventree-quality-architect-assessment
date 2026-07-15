import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PartPage } from '../pages/PartPage';

test.describe('InvenTree Part Management E2E Tests', () => {
  let loginPage: LoginPage;
  let partPage: PartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    partPage = new PartPage(page);

    // Navigate and login
    await loginPage.goto();
    // Use test credentials
    await loginPage.login('admin', 'inventree');
    await loginPage.expectLoggedIn();
  });

  test('Create, Search, and Delete a Part (Happy Path)', async ({ page }) => {
    const partName = 'E2E Test Resistor';
    const partIPN = 'E2E-RES-100K';
    const partDesc = '100k Ohm resistor created during automated E2E tests';

    await partPage.gotoParts();

    // 1. Create part
    await partPage.createPart(partName, partIPN, partDesc);
    
    // 2. Go back to parts and search
    await partPage.gotoParts();
    await partPage.searchPart(partIPN);
    await partPage.expectPartInTable(partIPN, partName);

    // 3. Navigate to details and delete
    const partLink = page.locator(`a:has-text("${partIPN}")`).first();
    await partLink.click();
    await partPage.waitForIdle();
    
    // Delete the part
    await partPage.deleteCurrentPart();
    
    // 4. Verify deleted (search should yield no results or toast alert confirmation)
    await partPage.gotoParts();
    await partPage.searchPart(partIPN);
    const noResults = page.locator('text=No matching records found, tbody tr >> text=No');
    await expect(noResults.first()).toBeVisible();
  });

  test('Prevent Creating Part with Duplicate IPN (Negative Path)', async ({ page }) => {
    const partName = 'Duplicate Part A';
    const partIPN = 'DUP-IPN-999';
    const partDesc = 'First instance part';

    await partPage.gotoParts();
    
    // Create first part
    await partPage.createPart(partName, partIPN, partDesc);

    // Attempt to create second part with same IPN
    await partPage.gotoParts();
    await page.locator('#btn-part-create, button:has-text("New Part")').click();
    await page.locator('input[name="name"]').fill('Duplicate Part B');
    await page.locator('input[name="IPN"]').fill(partIPN);
    await page.locator('button:has-text("Save")').click();

    // Verify duplicate validation warning
    const validationError = page.locator('.invalid-feedback, .errorlist, text=Part with this IPN already exists');
    await expect(validationError.first()).toBeVisible();
  });
});
