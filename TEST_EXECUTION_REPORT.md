# Test Execution Report

| Field | Value |
|-------|-------|
| **Report ID** | TER-86d2yyf8w-20260515 |
| **Project / Task** | Login (`86d2yyf8w`) |
| **Application** | Sauce Labs Demo Store |
| **Application URL** | https://www.saucedemo.com |
| **Test Plan Source** | `Test_Scenarios.xlsx` — worksheet `86d2yyf8w` |
| **Automation Suite** | `tests/86d2yyf8w/` |
| **Execution Date** | 2026-05-15 |
| **Executed By** | Automated (Playwright) |
| **Report Status** | Final |

---

## 1. Executive Summary

Automated regression was executed for the **Login** user story (ClickUp task `86d2yyf8w`) against the Sauce Demo application. Six test scenarios from the reviewed test plan were automated and run across three desktop browsers (Chrome, Firefox, Safari via Playwright).

### Summary Metrics

| Metric | Count | % |
|--------|------:|--:|
| **Total test cases planned** | 6 | 100% |
| **Test cases executed (unique scenarios)** | 6 | 100% |
| **Total automated executions** | 18 | — |
| **Passed** | 18 | 100% |
| **Failed** | 0 | 0% |
| **Blocked** | 0 | 0% |
| **Skipped** | 0 | 0% |

### Overall Status

| Status | Result |
|--------|--------|
| **Overall execution** | **PASS** |
| **Application under test** | No open defects identified in this cycle |
| **Automation health** | All scripts passing on final run |

**Conclusion:** All planned login scenarios passed on the final execution across Chromium, Firefox, and WebKit. The login feature meets acceptance criteria defined in the test plan for the scope covered (TC001–TC006). One test-script issue discovered during initial automation stabilization was corrected before sign-off (see Defects Log — DEF-001, Closed).

---

## 2. Test Scope & Plan Reference

| Item | Detail |
|------|--------|
| User story | Navigate to https://saucedemo.com and log in |
| ClickUp task | [Login (86d2yyf8w)](https://app.clickup.com/t/86d2yyf8w) |
| Automation field | Tests Generated |
| In-scope | Valid login, invalid credentials, locked account, empty field validation |
| Out-of-scope (this cycle) | TC007–TC020 (extended scenarios in full test plan template; not yet in active worksheet) |

### Planned Test Cases

| ID | Title | Type |
|----|-------|------|
| TC001 | Successful Login with Valid Credentials | Positive |
| TC002 | Login with Invalid Username | Negative |
| TC003 | Login with Invalid Password | Negative |
| TC004 | Login with Locked Out Account | Negative |
| TC005 | Login with Empty Username Field | Negative |
| TC006 | Login with Empty Password Field | Negative |

---

## 3. Execution Results

### 3.1 Run Information

| Attribute | Value |
|-----------|-------|
| **Run start** | 2026-05-15T15:16:56.608Z |
| **Duration** | ~25.2 seconds |
| **Framework** | Playwright 1.59.1 |
| **Command** | `npx playwright test tests/86d2yyf8w` |
| **Parallel workers** | 4 |
| **Retries** | 0 (local run) |

### 3.2 Results by Test Case (all browsers)

| Test Case | Chromium | Firefox | WebKit (Safari) | **Overall** |
|-----------|:--------:|:-------:|:---------------:|:-----------:|
| TC001 - Successful Login with Valid Credentials | Pass | Pass | Pass | **Pass** |
| TC002 - Login with Invalid Username | Pass | Pass | Pass | **Pass** |
| TC003 - Login with Invalid Password | Pass | Pass | Pass | **Pass** |
| TC004 - Login with Locked Out Account | Pass | Pass | Pass | **Pass** |
| TC005 - Login with Empty Username Field | Pass | Pass | Pass | **Pass** |
| TC006 - Login with Empty Password Field | Pass | Pass | Pass | **Pass** |

### 3.3 Results by Browser

| Browser (Playwright project) | Executed | Passed | Failed | Blocked |
|------------------------------|:--------:|:------:|:------:|:-------:|
| Chromium (Desktop Chrome) | 6 | 6 | 0 | 0 |
| Firefox (Desktop Firefox) | 6 | 6 | 0 | 0 |
| WebKit (Desktop Safari) | 6 | 6 | 0 | 0 |
| **Total** | **18** | **18** | **0** | **0** |

### 3.4 Suite Files Executed

| Suite file | Tests |
|------------|------:|
| `tests/86d2yyf8w/login-positive.spec.ts` | 1 |
| `tests/86d2yyf8w/login-negative.spec.ts` | 5 |

---

## 4. Defects Log

### 4.1 Open Defects (Application)

*No open application defects from the final test execution.*

---

### 4.2 Closed / Resolved Items

#### DEF-001 — Test script assertion text mismatch (Automation)

| Field | Detail |
|-------|--------|
| **Bug ID** | DEF-001 |
| **Severity** | **Low** |
| **Type** | Test automation (not application defect) |
| **Status** | **Closed — Fixed** |
| **Affected tests** | TC002, TC003 (initial Chromium-only run during script stabilization) |
| **Found during** | First automated run before assertion correction |
| **Resolved in** | `tests/86d2yyf8w/login-negative.spec.ts` |

**Title:** Error message assertion expected wrong substring for invalid login

**Description:**  
Automated tests TC002 and TC003 failed because the assertion expected the error text to contain `"Username and password do not match any user in this system"`. The live Sauce Demo application displays `"Epic sadface: Username and password do not match any user in this service"`. Application behavior is correct; the test script expected text did not match the deployed UI copy.

**Steps to Reproduce (historical failure):**

1. Navigate to https://www.saucedemo.com/
2. Enter invalid username `invalid_user` and password `secret_sauce` (TC002), or valid username `standard_user` and password `wrong_password` (TC003)
3. Click **Login**
4. Run automated assertion: `expect(errorMessage).toContainText('...this system')`

**Expected vs Actual Behavior:**

| | Detail |
|---|--------|
| **Expected (test script)** | Error contains `"...this system"` |
| **Actual (application)** | Error contains `"...this service"` (prefix: `Epic sadface:`) |
| **Expected (test plan)** | Login fails; error message appears; user remains on login page |
| **Actual (application behavior)** | Meets test plan — failure was assertion wording only |

**Resolution:**  
Assertion updated to partial match: `toContainText('do not match any user in this')`. Re-run: **18/18 passed**.

**Screenshots / Evidence:**

| Evidence | Location |
|----------|----------|
| Failure screenshots (initial run) | `test-results/86d2yyf8w-login-negative-L-d3ea7-Login-with-Invalid-Username-chromium/test-failed-1.png` |
| Failure screenshots (initial run) | `test-results/86d2yyf8w-login-negative-L-b3289-Login-with-Invalid-Password-chromium/test-failed-1.png` |
| HTML execution report (final run) | `playwright-report/index.html` (open via `npx playwright show-report`) |
| Last run status | `test-results/.last-run.json` — `"status": "passed"` |

*Note: Failure screenshots are generated only on failed runs (`screenshot: 'only-on-failure'`). After the final passing run, artifact folders may be overwritten. Re-run with a failing assertion to regenerate if archival copies are required.*

**Environment Details (when defect was found):**

| Item | Value |
|------|-------|
| OS | Windows 10.0.26200 (win32) |
| Host | DESKTOP-DUTUILQ |
| Node.js | v22.22.0 |
| Playwright | 1.59.1 |
| Browser | Chromium (Desktop Chrome) |
| Application URL | https://www.saucedemo.com |
| Test suite path | `C:\Users\Coder_Radhika\Playwright\tests\86d2yyf8w` |

---

## 5. Environment Details (Final Execution)

| Category | Configuration |
|----------|----------------|
| **Operating System** | Microsoft Windows 10.0.26200 |
| **Machine** | DESKTOP-DUTUILQ |
| **Node.js** | v22.22.0 |
| **Playwright** | 1.59.1 |
| **TypeScript** | 5.3.3 |
| **Browsers** | Chromium 131+, Firefox 132+, WebKit 18.2+ (Playwright-bundled) |
| **Base URL** | https://www.saucedemo.com |
| **Viewport** | Desktop (per Playwright device profiles) |
| **Network** | External (public demo site) |
| **CI** | No (local execution) |

---

## 6. Artifacts & Traceability

| Artifact | Path / Reference |
|----------|------------------|
| Test plan (Excel) | `C:\Users\Coder_Radhika\Test_Scenarios.xlsx` → sheet `86d2yyf8w` |
| Automation scripts | `C:\Users\Coder_Radhika\Playwright\tests\86d2yyf8w\` |
| Page Object | `tests/86d2yyf8w/pages/LoginPage.ts` |
| Playwright config | `playwright.config.ts` |
| HTML report | `playwright-report/index.html` |
| ClickUp task | https://app.clickup.com/t/86d2yyf8w |

**View HTML report:**

```bash
cd C:\Users\Coder_Radhika\Playwright
npx playwright show-report
```

---

## 7. Recommendations

1. **Test plan alignment:** Update test plan expected-result text for TC002/TC003 to reference `"this service"` (or use partial wording) to match live application copy.
2. **Extended coverage:** Add automation for TC007–TC020 when those scenarios are added to the active worksheet.
3. **Testcases.xlsx sync:** Align `Testcases.xlsx` sheet `86d2yyf8w` with the reviewed login scenarios in `Test_Scenarios.xlsx` for single source of truth.
4. **CI integration:** Run `npm run test:login` in pipeline on each change to login specs.

---

## 8. Sign-Off

| Role | Name | Date | Status |
|------|------|------|--------|
| Test execution | Playwright (automated) | 2026-05-15 | Complete |
| Overall result | — | 2026-05-15 | **PASS** |

---

*Report generated for ClickUp task 86d2yyf8w — Login feature test cycle.*
