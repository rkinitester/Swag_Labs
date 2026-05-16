import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const agentsRoot = path.resolve(__dirname, '..');
export const repoRoot = path.resolve(agentsRoot, '..');
export const generatedDir = path.join(agentsRoot, 'generated');
export const fixturesDir = path.join(agentsRoot, 'fixtures');
