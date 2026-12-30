import { afterAll, describe, expect, it } from 'bun:test';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const directory = mkdtempSync(join(tmpdir(), 'resume-'));
afterAll(() => rmSync(directory, { recursive: true }));

/** Run the root script, on the site's résumé unless given another one. */
const validateResume = (resume?: object) => {
  const args: string[] = [];
  if (resume !== undefined) {
    const file = join(directory, 'resume.json');
    writeFileSync(file, JSON.stringify(resume));
    args.push(file);
  }
  const { exitCode, stderr } = Bun.spawnSync(['bun', 'run', 'validate:resume', ...args], {
    cwd: join(import.meta.dir, '../..')
  });
  return { exitCode, errors: stderr.toString() };
};

describe('validate:resume', () => {
  it('passes the résumé the site publishes', () => {
    expect(validateResume().exitCode).toBe(0);
  });

  it('passes a valid résumé', () => {
    const resume = { basics: { email: 'ada@example.com' }, work: [{ startDate: '2020-01' }] };

    expect(validateResume(resume).exitCode).toBe(0);
  });

  it('fails, printing every error', () => {
    const resume = { basics: { email: 'not-an-email' }, work: [{ startDate: 'January 2020' }] };

    const { exitCode, errors } = validateResume(resume);

    expect(exitCode).not.toBe(0);
    expect(errors).toContain('basics.email');
    expect(errors).toContain('work[0].startDate');
  });

  it('rejects "present" as an end date', () => {
    const { exitCode, errors } = validateResume({ work: [{ endDate: 'present' }] });

    expect(exitCode).not.toBe(0);
    expect(errors).toContain('work[0].endDate');
  });
});
