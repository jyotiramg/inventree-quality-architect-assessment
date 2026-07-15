import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class PartPage extends BasePage {
  private readonly addPartButton: Locator;
  private readonly partNameInput: Locator;
  private readonly partIPNInput: Locator;
  private readonly partDescriptionInput: Locator;
  private readonly partCategorySelect: Locator;
  private readonly searchInput: Locator;
  private readonly partTableRows: Locator;
  private readonly optionsButton: Locator;
  private readonly deleteButton: Locator;

  constructor(page: Page) {
    super(page);
    this.addPartButton = page.locator('#btn-part-create, button:has-text("New Part")');
    this.partNameInput = page.locator('input[name="name"], #id_name');
    this.partIPNInput = page.locator('input[name="IPN"], #id_IPN');
    this.partDescriptionInput = page.locator('textarea[name="description"], #id_description');
    this.partCategorySelect = page.locator('select[name="category"], #id_category');
    this.searchInput = page.locator('input[type="search"], #part-table_filter input');
    this.partTableRows = page.locator('#part-table tbody tr, .part-table tr');
    this.optionsButton = page.locator('#part-options-button, button:has-text("Options")');
    this.deleteButton = page.locator('#part-delete-button, a:has-text("Delete Part"), button:has-text("Delete")');
  }

  async gotoParts(): Promise<void> {
    await this.navigateTo('/part/');
    await this.waitForIdle();
  }

  // Action to create a part
  async createPart(name: string, ipn: string, description: string, categoryName?: string): Promise<void> {
    await this.addPartButton.click();
    await this.partNameInput.fill(name);
    await this.partIPNInput.fill(ipn);
    await this.partDescriptionInput.fill(description);

    if (categoryName) {
      // Choose category from dropdown (select by label)
      await this.partCategorySelect.selectOption({ label: categoryName });
    }

    await this.clickSave();
    await this.waitForIdle();
  }

  // Action to search for a part in the table
  async searchPart(ipn: string): Promise<void> {
    await this.searchInput.fill(ipn);
    await this.page.keyboard.press('Enter');
    await this.waitForIdle();
  }

  // Verify part exists in table
  async expectPartInTable(ipn: string, name: string): Promise<void> {
    const row = this.partTableRows.filter({ hasText: ipn });
    await expect(row).toBeVisible();
    await expect(row).toContainText(name);
  }

  // Delete the currently open part
  async deleteCurrentPart(): Promise<void> {
    await this.optionsButton.click();
    await this.deleteButton.click();
    await this.clickConfirmDelete();
    await this.waitForIdle();
  }
}
