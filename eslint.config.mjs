// @ts-check

import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig({
  ignores: ["dist/**", "**/dist/**"]
},
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    // Tests import packages by name, so their `exports` fields apply.
    files: ["test/**"],
    rules: {
      "no-restricted-imports": ["error", { patterns: ["**/packages/**"] }],
    },
  },
);
