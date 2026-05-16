/**
 * Run READ-Agent → TEST-PLAN-Agent → TEST-GEN-Agent in order.
 * Usage (repo root): npm run agent:pipeline
 */

import { spawnSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

const steps = ['READ-Agent.mjs', 'TEST-PLAN-Agent.mjs', 'TEST-GEN-Agent.mjs'];

for (const file of steps) {
  const script = path.join(__dirname, file);
  const r = spawnSync(process.execPath, [script], {
    cwd: repoRoot,
    stdio: 'inherit',
    env: process.env,
  });
  if (r.status !== 0) {
    process.exit(r.status ?? 1);
  }
}

console.log('agent:pipeline finished OK');
