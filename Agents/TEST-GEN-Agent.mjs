/**
 * TEST-GEN-Agent — Run Playwright data-driven tests; on success set Automation → Tests Generated.
 *
 * Prerequisite: Agents/generated/test-cases.json from TEST-PLAN-Agent.
 *
 * Env: CLICKUP_API_TOKEN (for status update), CLICKUP_AUTOMATION_FIELD_ID if needed,
 *      SKIP_CLICKUP_AUTOMATION_UPDATE=1 to skip field update.
 */

import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import { generatedDir, repoRoot } from './lib/paths.mjs';
import { setAutomationOrderIndex, resolveAutomationFieldId, AutomationIndex } from './lib/clickup-automation.mjs';

const token = process.env.CLICKUP_API_TOKEN || process.env.CLICKUP_TOKEN || '';
const skipUpdate = process.env.SKIP_CLICKUP_AUTOMATION_UPDATE === '1';
const envFieldId = process.env.CLICKUP_AUTOMATION_FIELD_ID;

const tcPath = path.join(generatedDir, 'test-cases.json');
if (!fs.existsSync(tcPath)) {
  console.error('TEST-GEN-Agent: run TEST-PLAN-Agent first (missing test-cases.json).');
  process.exit(1);
}

const taskPath = path.join(generatedDir, 'clickup-task.json');
if (!fs.existsSync(taskPath)) {
  console.error('TEST-GEN-Agent: missing clickup-task.json.');
  process.exit(1);
}

const task = JSON.parse(fs.readFileSync(taskPath, 'utf8'));
const taskId = String(task.id ?? '');

const play = spawnSync('npx playwright test tests/86d2yyf8w/login.spec.ts', {
  cwd: repoRoot,
  stdio: 'inherit',
  shell: true,
  env: process.env,
});

const exitCode = play.status ?? 1;

if (exitCode !== 0) {
  console.error('TEST-GEN-Agent: Playwright failed — not updating ClickUp to Tests Generated.');
  process.exit(exitCode);
}

console.log('TEST-GEN-Agent: Playwright passed.');

const fieldId = resolveAutomationFieldId(task, envFieldId);
if (!fieldId) {
  console.warn('TEST-GEN-Agent: could not resolve Automation field id. Skipping ClickUp update.');
} else if (skipUpdate || !token || task.fallback === true) {
  console.log('TEST-GEN-Agent: skipping Automation → Tests Generated (no token, stub, or SKIP_*).');
} else {
  try {
    await setAutomationOrderIndex(token, taskId, fieldId, AutomationIndex.TestsGenerated);
    console.log(`TEST-GEN-Agent: ClickUp Automation set to Tests Generated (index ${AutomationIndex.TestsGenerated}).`);
  } catch (e) {
    console.error('TEST-GEN-Agent: ClickUp update failed:', e.response?.data || e.message);
    process.exit(1);
  }
}

console.log('TEST-GEN-Agent OK');
