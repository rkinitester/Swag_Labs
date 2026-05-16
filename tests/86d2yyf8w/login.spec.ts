import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { LoginPage } from './pages/LoginPage';

type CaseType = 'success' | 'auth_error' | 'locked_out' | 'empty_username' | 'empty_password';

interface TestCaseRow {
  id: string;
  title: string;
  type: CaseType;
  username?: string;
  password?: string;
  errorContains?: string;
  expectFieldErrors?: boolean;
  expectInventoryCount?: number;
}

interface TestCasesFile {
  taskId: string;
  appName: string;
  cases: TestCaseRow[];
}

function loadTestCases(): TestCasesFile {
  const explicit = process.env.TEST_CASES_FILE;
  const generated = path.resolve(process.cwd(), 'Agents/generated/test-cases.json');
  const defaultFixture = path.resolve(process.cwd(), 'Agents/fixtures/test-cases.86d2yyf8w.json');
  let filePath: string;
  if (explicit) {
    filePath = path.isAbsolute(explicit) ? explicit : path.resolve(process.cwd(), explicit);
  } else if (fs.existsSync(generated)) {
    filePath = generated;
  } else {
    filePath = defaultFixture;
  }
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw) as TestCasesFile;
}

const data = loadTestCases();

test.describe(`${data.appName} — task ${data.taskId} (data-driven)`, () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  for (const c of data.cases) {
    test(c.title, async () => {
      switch (c.type) {
        case 'success': {
          await loginPage.login(c.username!, c.password!);
          await loginPage.expectInventoryPage();
          if (c.expectInventoryCount != null) {
            await expect(loginPage.page.locator('.inventory_item')).toHaveCount(c.expectInventoryCount);
          }
          break;
        }
        case 'auth_error': {
          await loginPage.login(c.username!, c.password!);
          await loginPage.expectLoginPageWithError();
          if (c.errorContains) {
            await expect(loginPage.errorMessage).toContainText(c.errorContains);
          }
          if (c.expectFieldErrors) {
            await expect(loginPage.page.locator('[data-test="username"]')).toHaveAttribute('class', /error/);
            await expect(loginPage.page.locator('[data-test="password"]')).toHaveAttribute('class', /error/);
          }
          break;
        }
        case 'locked_out': {
          await loginPage.login(c.username!, c.password!);
          await loginPage.expectLoginPageWithError();
          if (c.errorContains) {
            await expect(loginPage.errorMessage).toContainText(c.errorContains);
          }
          await expect(loginPage.page).toHaveURL('https://www.saucedemo.com/');
          break;
        }
        case 'empty_username': {
          await loginPage.usernameInput.fill('');
          await loginPage.passwordInput.fill(c.password ?? '');
          await loginPage.loginButton.click();
          await loginPage.expectLoginPageWithError();
          await expect(loginPage.errorMessage).toBeVisible();
          break;
        }
        case 'empty_password': {
          await loginPage.usernameInput.fill(c.username ?? '');
          await loginPage.passwordInput.fill('');
          await loginPage.loginButton.click();
          await loginPage.expectLoginPageWithError();
          await expect(loginPage.errorMessage).toBeVisible();
          break;
        }
        default: {
          const _x: never = c.type;
          throw new Error(`Unknown case type: ${_x}`);
        }
      }
    });
  }
});
