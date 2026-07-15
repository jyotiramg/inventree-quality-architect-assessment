import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Navigate to a URL relative to baseURL
  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  // Wait for network to be idle
  async waitForIdle(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  // Handle generic error alerts / toast notifications
  async expectToastMessage(message: string | RegExp): Promise<void> {
    const toast = this.page.locator('.toast-body, .alert, [role="alert"]').first();
    await expect(toast).toBeVisible();
    await expect(toast).toContainText(message);
  }

  // Click standard save or confirm buttons
  async clickSave(): Promise<void> {
    const saveButton = this.page.locator('button:has-text("Save"), button:has-text("Submit"), button[type="submit"]').first();
    await saveButton.click();
  }

  // Click standard delete/cancel buttons
  async clickConfirmDelete(): Promise<void> {
    const confirmButton = this.page.locator('button:has-text("Confirm"), button:has-text("Delete")').first();
    await confirmButton.click();
  }
}
