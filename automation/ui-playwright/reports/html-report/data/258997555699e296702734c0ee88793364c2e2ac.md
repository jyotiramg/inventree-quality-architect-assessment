# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: part-management.spec.ts >> InvenTree Part Management E2E Tests >> Prevent Creating Part with Duplicate IPN (Negative Path)
- Location: tests\part-management.spec.ts:50:7

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:8000/accounts/login/
Call log:
  - navigating to "http://localhost:8000/accounts/login/", waiting until "load"

```

# Test source

```ts
  1  | import { Page, Locator, expect } from '@playwright/test';
  2  | 
  3  | export class BasePage {
  4  |   protected readonly page: Page;
  5  | 
  6  |   constructor(page: Page) {
  7  |     this.page = page;
  8  |   }
  9  | 
  10 |   // Navigate to a URL relative to baseURL
  11 |   async navigateTo(url: string): Promise<void> {
> 12 |     await this.page.goto(url);
     |                     ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:8000/accounts/login/
  13 |   }
  14 | 
  15 |   // Wait for network to be idle
  16 |   async waitForIdle(): Promise<void> {
  17 |     await this.page.waitForLoadState('networkidle');
  18 |   }
  19 | 
  20 |   // Handle generic error alerts / toast notifications
  21 |   async expectToastMessage(message: string | RegExp): Promise<void> {
  22 |     const toast = this.page.locator('.toast-body, .alert, [role="alert"]').first();
  23 |     await expect(toast).toBeVisible();
  24 |     await expect(toast).toContainText(message);
  25 |   }
  26 | 
  27 |   // Click standard save or confirm buttons
  28 |   async clickSave(): Promise<void> {
  29 |     const saveButton = this.page.locator('button:has-text("Save"), button:has-text("Submit"), button[type="submit"]').first();
  30 |     await saveButton.click();
  31 |   }
  32 | 
  33 |   // Click standard delete/cancel buttons
  34 |   async clickConfirmDelete(): Promise<void> {
  35 |     const confirmButton = this.page.locator('button:has-text("Confirm"), button:has-text("Delete")').first();
  36 |     await confirmButton.click();
  37 |   }
  38 | }
  39 | 
```