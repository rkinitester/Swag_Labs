import { test, expect } from '@playwright/test';
import { LoginPage, parseTestData } from './pages/LoginPage';

const INVALID_USERNAME = parseTestData('Username: invalid_user`nPassword: secret_sauce');
const INVALID_PASSWORD = parseTestData('Username: standard_user`nPassword: wrong_password');
const LOCKED_OUT_USER = parseTestData('Username: locked_out_user`nPassword: secret_sauce');
const EMPTY_USERNAME = parseTestData('Username: [empty]`nPassword: secret_sauce');
const EMPTY_PASSWORD = parseTestData('Username: standard_user`nPassword: [empty]');

test.describe('Login - Negative scenarios @86d2yyf8w', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  test('TC002 - Login with Invalid Username', async () => {
    await loginPage.login(INVALID_USERNAME.username, INVALID_USERNAME.password);
    await loginPage.expectLoginPageWithError();
    await expect(loginPage.errorMessage).toContainText('do not match any user in this');
    await expect(loginPage.page.locator('[data-test="username"]')).toHaveAttribute('class', /error/);
    await expect(loginPage.page.locator('[data-test="password"]')).toHaveAttribute('class', /error/);
  });

  test('TC003 - Login with Invalid Password', async () => {
    await loginPage.login(INVALID_PASSWORD.username, INVALID_PASSWORD.password);
    await loginPage.expectLoginPageWithError();
    await expect(loginPage.errorMessage).toContainText('do not match any user in this');
    await expect(loginPage.page.locator('[data-test="username"]')).toHaveAttribute('class', /error/);
    await expect(loginPage.page.locator('[data-test="password"]')).toHaveAttribute('class', /error/);
  });

  test('TC004 - Login with Locked Out Account', async () => {
    await loginPage.login(LOCKED_OUT_USER.username, LOCKED_OUT_USER.password);
    await loginPage.expectLoginPageWithError();
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out');
    await expect(loginPage.page).toHaveURL('https://www.saucedemo.com/');
  });

  test('TC005 - Login with Empty Username Field', async () => {
    await loginPage.usernameInput.fill('');
    await loginPage.passwordInput.fill(EMPTY_USERNAME.password);
    await loginPage.loginButton.click();
    await loginPage.expectLoginPageWithError();
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('TC006 - Login with Empty Password Field', async () => {
    await loginPage.usernameInput.fill(EMPTY_PASSWORD.username);
    await loginPage.passwordInput.fill('');
    await loginPage.loginButton.click();
    await loginPage.expectLoginPageWithError();
    await expect(loginPage.errorMessage).toBeVisible();
  });
});
