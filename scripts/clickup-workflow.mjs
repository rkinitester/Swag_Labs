/**
 * End-to-end workflow step 1: Pull ClickUp task → generated artifacts → test-case JSON.
 *
 * Environment:
 *   CLICKUP_API_TOKEN  — Personal API token (GitHub: secret CLICKUP_API_TOKEN)
 *   CLICKUP_LIST_ID    — List ID containing tasks (GitHub: secret CLICKUP_LIST_ID)
 *   CLICKUP_TASK_ID    — Optional; lock to one task id
 *   CLICKUP_AUTOMATION_INDEX — Option index for Automation dropdown (default 2 = Reviewed)
 *
 * Local run without secrets: copies fixtures only (not for CI).
 * CI: set GITHUB_ACTIONS — missing token/list id exits with error.
 *
 * Outputs (under ./generated/):
 *   clickup-task.json, user-story.txt, test-cases.json
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import axios from 'axios';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'generated');

const token = process.env.CLICKUP_API_TOKEN || process.env.CLICKUP_TOKEN;
const listId = process.env.CLICKUP_LIST_ID;
const taskIdFilter = process.env.CLICKUP_TASK_ID;
const automationIndex = parseInt(process.env.CLICKUP_AUTOMATION_INDEX ?? '2', 10);

/** Map ClickUp task id → committed fixture file (extend for new apps) */
const TASK_FIXTURE_MAP = {
  '86d2yyf8w': 'test-cases.86d2yyf8w.json',
};

function copyFixtureOnly(reason) {
  fs.mkdirSync(outDir, { recursive: true });
  const fixtureName = TASK_FIXTURE_MAP['86d2yyf8w'];
  const src = path.join(root, 'fixtures', fixtureName);
  fs.copyFileSync(src, path.join(outDir, 'test-cases.json'));
  const stub = [
    `(${reason})`,
    'Task ID: 86d2yyf8w (fixture fallback)',
    'Using committed fixture for local runs without ClickUp credentials.',
  ].join('\n');
  fs.writeFileSync(path.join(outDir, 'user-story.txt'), stub, 'utf8');
  fs.writeFileSync(path.join(outDir, 'clickup-task.json'), JSON.stringify({ fallback: true }, null, 2));
  console.log(`generated/test-cases.json ← fixtures/${fixtureName} (${reason})`);
}

if (!token || !listId) {
  if (process.env.GITHUB_ACTIONS === 'true' || process.env.CI === 'true') {
    console.error('CI requires CLICKUP_API_TOKEN and CLICKUP_LIST_ID secrets.');
    process.exit(1);
  }
  copyFixtureOnly('no ClickUp env');
  process.exit(0);
}

const api = axios.create({
  baseURL: 'https://api.clickup.com/api/v2',
  headers: { Authorization: token },
});

const { data: listData } = await api.get(`/list/${listId}/task`, {
  params: { include_closed: 'false' },
});

let tasks = listData.tasks || [];

if (taskIdFilter) {
  tasks = tasks.filter((t) => String(t.id) === String(taskIdFilter));
} else {
  tasks = tasks.filter((t) => {
    const f = t.custom_fields?.find((cf) => cf.name === 'Automation');
    return f != null && f.value === automationIndex;
  });
}

if (tasks.length === 0) {
  console.error('No tasks matched filters (LIST_ID, TASK_ID, AUTOMATION_INDEX).');
  process.exit(1);
}

const task = tasks[0];
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'clickup-task.json'), JSON.stringify(task, null, 2), 'utf8');

const desc = String(task.description || task.text_content || '').trim();
const story = [
  `Task ID: ${task.id}`,
  `Name: ${task.name}`,
  `URL: ${task.url}`,
  '',
  desc || '(no description)',
].join('\n');
fs.writeFileSync(path.join(outDir, 'user-story.txt'), story, 'utf8');

const fixtureName = TASK_FIXTURE_MAP[String(task.id)];
if (!fixtureName) {
  console.error(
    `No fixtures/test-cases mapping for task ${task.id}. Add TASK_FIXTURE_MAP in scripts/clickup-workflow.mjs and commit a JSON fixture.`
  );
  process.exit(1);
}

const fixturePath = path.join(root, 'fixtures', fixtureName);
if (!fs.existsSync(fixturePath)) {
  console.error(`Missing fixture: ${fixturePath}`);
  process.exit(1);
}

fs.copyFileSync(fixturePath, path.join(outDir, 'test-cases.json'));
console.log('OK:', task.id, task.name);
console.log('Wrote', path.relative(root, path.join(outDir, 'test-cases.json')));
