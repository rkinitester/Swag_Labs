# Automation pipeline (ClickUp → Playwright)

Pipeline scripts live in **`Agents/`** (see [Agents/README.md](Agents/README.md)).

Run the full chain from the repo root:

```bash
npm run agent:pipeline
```

This runs **READ-Agent** → **TEST-PLAN-Agent** → **TEST-GEN-Agent**.

---

## Agents (short)

| Agent | Role |
|--------|------|
| **READ-Agent** | Pull user story from ClickUp, write `clickup-task.json`, `user-story.txt`, `analysis.json`. |
| **TEST-PLAN-Agent** | Build `test-cases.json` + summary; set ClickUp **Automation** → **TestPlan Ready**. |
| **TEST-GEN-Agent** | Run Playwright; on pass set **Automation** → **Tests Generated**. |

Outputs: **`Agents/generated/`** (gitignored).

---

## Environment variables

```powershell
$env:CLICKUP_API_TOKEN = "pk_..."
$env:CLICKUP_LIST_ID   = "901614899890"
$env:CLICKUP_TASK_ID   = "86d2yyf8w"   # optional
# When picking a task from the list: 0 Need TestPlan … 3 Tests Generated (default 0)
$env:CLICKUP_AUTOMATION_INDEX = "0"
# If `clickup-task.json` has no custom_fields (local stub), set field UUID:
# $env:CLICKUP_AUTOMATION_FIELD_ID = "9b4ff788-..."
```

Individual steps: `npm run agent:read`, `npm run agent:test-plan`, `npm run agent:test-gen`.

Skip ClickUp status updates: `$env:SKIP_CLICKUP_AUTOMATION_UPDATE = "1"`.

---

## Playwright data file

`tests/86d2yyf8w/login.spec.ts` reads, in order: `TEST_CASES_FILE`, then `Agents/generated/test-cases.json`, then `Agents/fixtures/test-cases.86d2yyf8w.json`.

---

## GitHub Actions

**Actions → “ClickUp to Playwright”** runs `npm run agent:pipeline` with secrets (see [Agents/README.md](Agents/README.md)).

---

## Security

Never commit API tokens. Use GitHub **Secrets** and local environment variables only.
