# Agents — ClickUp → test plan → Playwright

All automation agents live here for a single entry point.

## Scripts

| File | npm script | Purpose |
|------|------------|---------|
| `READ-Agent.mjs` | `npm run agent:read` | Fetch task from ClickUp; write `generated/clickup-task.json`, `user-story.txt`, `analysis.json`. |
| `TEST-PLAN-Agent.mjs` | `npm run agent:test-plan` | Copy fixture → `generated/test-cases.json`; write `test-plan-summary.txt`; set Automation → **TestPlan Ready** (unless skipped). |
| `TEST-GEN-Agent.mjs` | `npm run agent:test-gen` | Run Playwright data-driven login tests; if pass, set Automation → **Tests Generated**. |
| `run-pipeline.mjs` | `npm run agent:pipeline` | Runs the three agents in order. |

## Layout

- **`fixtures/`** — Committed test matrices (`test-cases.<taskId>.json`). Extend `lib/task-fixtures.mjs` when adding tasks.
- **`lib/`** — Shared paths, ClickUp Automation API helpers, story analysis.
- **`generated/`** — Created at runtime (gitignored): artifacts from READ / TEST-PLAN / TEST-GEN.

## Prerequisites

Run from **repository root** so Playwright and `Agents/generated` paths resolve correctly.

## ClickUp Automation field

Dropdown option **order index** (must match your workspace):

- `0` — Need TestPlan  
- `1` — TestPlan Ready (`TEST-PLAN-Agent`)  
- `2` — Reviewed  
- `3` — Tests Generated (`TEST-GEN-Agent`)

Updates use `POST /task/{taskId}/field/{fieldId}` with `{ "value": <index> }`.  
If the task JSON from READ-Agent has no `custom_fields` (local stub), set **`CLICKUP_AUTOMATION_FIELD_ID`** to your Automation field UUID.

## GitHub Actions

Workflow **ClickUp to Playwright** (`.github/workflows/e2e-from-clickup.yml`):

- Secrets: **`CLICKUP_API_TOKEN`**, **`CLICKUP_LIST_ID`**
- Optional inputs: task id, automation index (default `0` for **Need TestPlan**)

Artifacts: **`Agents/generated/`**, Playwright HTML report.

## Local without ClickUp

`READ-Agent` writes a **stub** task (`fallback: true`). Later agents skip ClickUp updates unless you provide a token and real task data.
