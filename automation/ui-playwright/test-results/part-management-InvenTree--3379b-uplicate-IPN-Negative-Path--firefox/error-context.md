# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: part-management.spec.ts >> InvenTree Part Management E2E Tests >> Prevent Creating Part with Duplicate IPN (Negative Path)
- Location: tests\part-management.spec.ts:50:7

# Error details

```
Error: page.goto: NS_ERROR_CONNECTION_REFUSED
Call log:
  - navigating to "http://localhost:8000/accounts/login/", waiting until "load"

```

# Page snapshot

```yaml
- article "Unable to connect" [ref=e3]:
  - img "Illustration of a fox looking at disconnected network cables." [ref=e5]
  - generic [ref=e7]:
    - heading "Unable to connect" [level=1] [ref=e8]
    - paragraph [ref=e9]:
      - text: Nightly can’t connect to the server at
      - strong [ref=e10]: localhost:8000
    - generic [ref=e11]:
      - heading "What can you do about it?" [level=3] [ref=e12]
      - list [ref=e13]:
        - listitem [ref=e14]: The site could be temporarily unavailable or too busy. Try again in a few moments.
        - listitem [ref=e15]: If you are unable to load any pages, check your computer’s network connection.
        - listitem [ref=e16]: If your computer or network is protected by a firewall or proxy, make sure that Nightly is permitted to access the web.
    - button "Try Again" [ref=e19]:
      - generic [ref=e21]:
        - generic: Try Again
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
     |                     ^ Error: page.goto: NS_ERROR_CONNECTION_REFUSED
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