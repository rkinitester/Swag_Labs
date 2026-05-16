/**
 * READ-Agent — Pull user story from ClickUp and analyze it.
 *
 * Outputs under Agents/generated/:
 *   clickup-task.json, user-story.txt, analysis.json
 *
 * Env: CLICKUP_API_TOKEN, CLICKUP_LIST_ID, optional CLICKUP_TASK_ID,
 *      CLICKUP_AUTOMATION_INDEX (default 0 = Need TestPlan; use 2 for Reviewed queue).
 */

import fs from 'fs';
import path from 'path';
import axios from 'axios';
import { repoRoot, generatedDir } from './lib/paths.mjs';
import { analyzeStory } from './lib/analyze-story.mjs';

const token = process.env.CLICKUP_API_TOKEN || process.env.CLICKUP_TOKEN;
const listId = process.env.CLICKUP_LIST_ID;
const taskIdFilter = process.env.CLICKUP_TASK_ID;
const automationIndex = parseInt(process.env.CLICKUP_AUTOMATION_INDEX ?? '0', 10);

const STUB_TASK_ID = '86d2yyf8w';

function writeLocalStub(reason) {
  fs.mkdirSync(generatedDir, { recursive: true });
  const stubTask = {
    id: STUB_TASK_ID,
    name: 'Login (local stub)',
    fallback: true,
    description: 'Go to https://www.saucedemo.com and login.',
    url: `https://app.clickup.com/t/${STUB_TASK_ID}`,
  };
  fs.writeFileSync(path.join(generatedDir, 'clickup-task.json'), JSON.stringify(stubTask, null, 2), 'utf8');
  const story = [`(${reason})`, '', `Task ID: ${stubTask.id}`, stubTask.description].join('\n');
  fs.writeFileSync(path.join(generatedDir, 'user-story.txt'), story, 'utf8');
  const analysis = analyzeStory(stubTask.description);
  fs.writeFileSync(path.join(generatedDir, 'analysis.json'), JSON.stringify(analysis, null, 2), 'utf8');
  console.log('READ-Agent: local stub (no ClickUp).', reason);
  console.log('Wrote', path.relative(repoRoot, generatedDir));
}

if (!token || !listId) {
  if (process.env.GITHUB_ACTIONS === 'true' || process.env.CI === 'true') {
    console.error('CI requires CLICKUP_API_TOKEN and CLICKUP_LIST_ID.');
    process.exit(1);
  }
  writeLocalStub('no ClickUp env');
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
  console.error('READ-Agent: no tasks matched LIST_ID / TASK_ID / AUTOMATION_INDEX.');
  process.exit(1);
}

const task = tasks[0];
fs.mkdirSync(generatedDir, { recursive: true });
fs.writeFileSync(path.join(generatedDir, 'clickup-task.json'), JSON.stringify(task, null, 2), 'utf8');

const desc = String(task.description || task.text_content || '').trim();
const story = [
  `Task ID: ${task.id}`,
  `Name: ${task.name}`,
  `URL: ${task.url}`,
  '',
  desc || '(no description)',
].join('\n');
fs.writeFileSync(path.join(generatedDir, 'user-story.txt'), story, 'utf8');

const analysis = analyzeStory(desc);
fs.writeFileSync(path.join(generatedDir, 'analysis.json'), JSON.stringify(analysis, null, 2), 'utf8');

console.log('READ-Agent OK:', task.id, task.name);
console.log('Analysis hints:', analysis.hints.join(', ') || '(none)');
console.log('Wrote', path.relative(repoRoot, generatedDir));
