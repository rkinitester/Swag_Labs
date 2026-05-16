/**
 * TEST-PLAN-Agent — Materialize test plan (test-cases.json), summary, set Automation → TestPlan Ready.
 *
 * Prerequisite: Agents/generated/clickup-task.json from READ-Agent.
 *
 * Env: CLICKUP_API_TOKEN (optional for local stub), CLICKUP_AUTOMATION_FIELD_ID (if task JSON has no custom_fields),
 *      SKIP_CLICKUP_AUTOMATION_UPDATE=1 to skip field update.
 */

import fs from 'fs';
import path from 'path';
import { generatedDir, repoRoot, fixturesDir } from './lib/paths.mjs';
import { TASK_FIXTURE_MAP } from './lib/task-fixtures.mjs';
import { setAutomationOrderIndex, resolveAutomationFieldId, AutomationIndex } from './lib/clickup-automation.mjs';

const token = process.env.CLICKUP_API_TOKEN || process.env.CLICKUP_TOKEN || '';
const skipUpdate = process.env.SKIP_CLICKUP_AUTOMATION_UPDATE === '1';
const envFieldId = process.env.CLICKUP_AUTOMATION_FIELD_ID;

const taskPath = path.join(generatedDir, 'clickup-task.json');
if (!fs.existsSync(taskPath)) {
  console.error('TEST-PLAN-Agent: run READ-Agent first (missing clickup-task.json).');
  process.exit(1);
}

const task = JSON.parse(fs.readFileSync(taskPath, 'utf8'));
const taskId = String(task.id ?? '');
if (!taskId) {
  console.error('TEST-PLAN-Agent: clickup-task.json has no id.');
  process.exit(1);
}

const fixtureName = TASK_FIXTURE_MAP[taskId];
if (!fixtureName) {
  console.error(`TEST-PLAN-Agent: add TASK_FIXTURE_MAP entry and Agents/fixtures file for task ${taskId}.`);
  process.exit(1);
}

const fixturePath = path.join(fixturesDir, fixtureName);
if (!fs.existsSync(fixturePath)) {
  console.error(`TEST-PLAN-Agent: missing fixture ${fixturePath}`);
  process.exit(1);
}

fs.mkdirSync(generatedDir, { recursive: true });
fs.copyFileSync(fixturePath, path.join(generatedDir, 'test-cases.json'));

const data = JSON.parse(fs.readFileSync(path.join(generatedDir, 'test-cases.json'), 'utf8'));
const lines = [
  `Test plan materialized for task ${data.taskId}`,
  `Application: ${data.appName}`,
  `Scenario count: ${data.cases.length}`,
  '',
  ...data.cases.map((c) => `${c.id} — ${c.title}`),
];
fs.writeFileSync(path.join(generatedDir, 'test-plan-summary.txt'), lines.join('\n'), 'utf8');
console.log('TEST-PLAN-Agent: test-cases.json + test-plan-summary.txt');

const fieldId = resolveAutomationFieldId(task, envFieldId);
if (!fieldId) {
  console.warn('TEST-PLAN-Agent: could not resolve Automation field id (set CLICKUP_AUTOMATION_FIELD_ID). Skipping ClickUp update.');
} else if (skipUpdate || !token || task.fallback === true) {
  console.log('TEST-PLAN-Agent: skipping Automation → TestPlan Ready (no token, stub task, or SKIP_*).');
} else {
  try {
    await setAutomationOrderIndex(token, taskId, fieldId, AutomationIndex.TestPlanReady);
    console.log(`TEST-PLAN-Agent: ClickUp Automation set to TestPlan Ready (index ${AutomationIndex.TestPlanReady}).`);
  } catch (e) {
    console.error('TEST-PLAN-Agent: ClickUp update failed:', e.response?.data || e.message);
    process.exit(1);
  }
}

console.log('TEST-PLAN-Agent OK');
