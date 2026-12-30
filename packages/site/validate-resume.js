// Check a résumé against the JSON Resume schema: bun run validate:resume [file]
import console from 'node:console';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import resumeSchema from '@jsonresume/schema';

const file = process.argv[2] ?? join(import.meta.dirname, 'resume.json');

resumeSchema.validate(JSON.parse(readFileSync(file, 'utf8')), (errors) => {
  for (const error of errors ?? []) {
    console.error(error.stack);
    process.exitCode = 1;
  }
});
