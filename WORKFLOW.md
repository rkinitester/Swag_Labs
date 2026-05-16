# End-to-end workflow: ClickUp → test plan → Playwright

This repo supports a **repeatable pipeline** you can run **locally** or on **GitHub Actions**:

1. **Pull** the right task from ClickUp (user story + metadata).
2. **Resolve** which **JSON test matrix** to use (per task id).
3. **Run** Playwright tests that read that JSON (**single source of truth** for scenarios).

Fully **automatic “any user story → code”** generation (without a maintained mapping or AI) is not reliable; the maintainable pattern is: **new task → add a fixture JSON + optional mapper** (minutes of work), then the same CI job runs forever.

---

## What runs in each step

| Step | Mechanism |
|------|-----------|
| Pull user story | `scripts/clickup-workflow.mjs` → `generated/user-story.txt`, `generated/clickup-task.json` |
| “Test plan” for automation | Committed JSON under `fixtures/test-cases.<taskId>.json` (export from Excel / ClickUp is optional) |
| Select plan for task | `TASK_FIXTURE_MAP` in `scripts/clickup-workflow.mjs` |
| Generate & run tests | `tests/86d2yyf8w/login.spec.ts` reads `TEST_CASES_FILE` (default: `fixtures/test-cases.86d2yyf8w.json`) |

---

## Local: one command after secrets

Set environment variables (PowerShell example):

```powershell
$env:CLICKUP_API_TOKEN = "pk_..."   # ClickUp personal token
$env:CLICKUP_LIST_ID   = "901614899890"
# Optional: pin one task
$env:CLICKUP_TASK_ID  = "86d2yyf8w"
# Optional: Automation dropdown index (0 Need TestPlan … 3 Tests Generated). Default 2 = Reviewed
$env:CLICKUP_AUTOMATION_INDEX = "2"
```

Then:

```powershell
npm ci
npm run workflow:clickup
$env:TEST_CASES_FILE = "generated/test-cases.json"
npx playwright test tests/86d2yyf8w/login.spec.ts
```

Without ClickUp env (local only), `workflow:clickup` still writes `generated/test-cases.json` from the **committed fixture** so you can run tests.

---

## GitHub Actions

Workflow: **`.github/workflows/e2e-from-clickup.yml`** (`workflow_dispatch`).

### Required repository secrets

| Secret | Meaning |
|--------|---------|
| `CLICKUP_API_TOKEN` | Same as ClickUp personal API token |
| `CLICKUP_LIST_ID` | List id that contains your tasks |

Optional manual input: **task id** to avoid ambiguity.

After deploy, open **Actions → “ClickUp to Playwright” → Run workflow**.

---

## Adding a new ClickUp task / application

1. Add `fixtures/test-cases.<newTaskId>.json` using the same shape as `fixtures/test-cases.86d2yyf8w.json`.
2. Register it in `TASK_FIXTURE_MAP` inside `scripts/clickup-workflow.mjs`.
3. Add or extend a Playwright spec that understands your case `type` values (or reuse the same `login.spec.ts` pattern for another folder).

For **different flows** (e.g. checkout), add `tests/<taskId>/checkout.spec.ts` and point the fixture `type` values to what that file expects—or keep one spec file per feature area.

---

## Optional: Excel or ClickUp as “test plan master”

- **Excel**: keep generating sheets as today; export or script-copy rows into `fixtures/test-cases.<id>.json` (or add a small `node scripts/xlsx-to-json.mjs` using `xlsx`).
- **ClickUp**: store scenarios in task description or custom fields and extend `clickup-workflow.mjs` to emit JSON instead of copying a static fixture (more code, same pattern).

---

## Security

Never commit API tokens. Use GitHub **Secrets** and local env vars only. Scripts under `.gitignore` that still contain old keys should be rotated in ClickUp.
