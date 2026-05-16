import { test, expect } from '@playwright/test';
import { LoginPage, parseTestData } from './pages/LoginPage';

const VALID_CREDENTIALS = parseTestData('Username: standard_user`nPassword: secret_sauce');

test.describe('Login - Positive scenarios @86d2yyf8w', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  test('TC001 - Successful Login with Valid Credentials', async () => {
    await loginPage.login(VALID_CREDENTIALS.username, VALID_CREDENTIALS.password);
    await loginPage.expectInventoryPage();
    await expect(loginPage.page.locator('.inventory_item')).toHaveCount(6);
  });
});
