import { type Locator, type Page, expect } from '@playwright/test';

const LOGIN_URL = 'https://www.saucedemo.com/';
const INVENTORY_URL = /inventory\.html/;

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly inventoryList: Locator;
  readonly burgerMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.inventoryList = page.locator('.inventory_list');
    this.burgerMenu = page.locator('#react-burger-menu-btn');
  }

  async goto(): Promise<void> {
    await this.page.goto(LOGIN_URL);
    await expect(this.loginButton).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectInventoryPage(): Promise<void> {
    await expect(this.page).toHaveURL(INVENTORY_URL);
    await expect(this.inventoryList).toBeVisible();
    await expect(this.burgerMenu).toBeVisible();
    await expect(this.errorMessage).not.toBeVisible();
  }

  async expectLoginPageWithError(): Promise<void> {
    await expect(this.page).toHaveURL(LOGIN_URL);
    await expect(this.errorMessage).toBeVisible();
  }
}

export function parseTestData(testData: string): { username: string; password: string } {
  const lines = testData.split(/`n|\n/).map((line) => line.trim());
  let username = '';
  let password = '';

  for (const line of lines) {
    if (line.toLowerCase().startsWith('username:')) {
      const value = line.replace(/^username:\s*/i, '').trim();
      username = value === '[empty]' ? '' : value;
    }
    if (line.toLowerCase().startsWith('password:')) {
      const value = line.replace(/^password:\s*/i, '').trim();
      password = value === '[empty]' ? '' : value;
    }
  }

  return { username, password };
}
