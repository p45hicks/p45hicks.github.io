import { afterAll, beforeAll, describe, it, expect } from 'bun:test';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = join(import.meta.dir, '../..');
const outDir = mkdtempSync(join(tmpdir(), 'site-build-'));
const built = (file: string) => readFileSync(join(outDir, file), 'utf8');

describe('site build', () => {
  beforeAll(() => {
    const build = Bun.spawnSync(['bun', 'run', 'build', '--outDir', outDir], {
      cwd: root,
      env: { ...process.env, NODE_ENV: 'production' }
    });
    expect(build.exitCode).toBe(0);
  }, 60_000);

  afterAll(() => {
    rmSync(outDir, { recursive: true, force: true });
  });

  it('serves the app for direct links, through a 404 page matching the index page', () => {
    expect(built('404.html')).toBe(built('index.html'));
  });
});
