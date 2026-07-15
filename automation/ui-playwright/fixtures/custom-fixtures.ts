import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PartPage } from '../pages/PartPage';

// Define custom fixtures type
type MyFixtures = {
  loginPage: LoginPage;
  partPage: PartPage;
};

// Extend base test to include POM page fixtures automatically
export const test = baseTest.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  partPage: async ({ page }, use) => {
    const partPage = new PartPage(page);
    await use(partPage);
  },
});

export { expect } from '@playwright/test';
