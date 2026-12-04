import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintPluginAstro from 'eslint-plugin-astro';

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...eslintPluginAstro.configs.recommended,
  {
    ignores: ['dist/', '.astro/', 'node_modules/', 'docs/'],
  },
  {
    files: ['src/pages/download-started.astro'],
    languageOptions: {
      globals: {
        downloadHref: 'readonly',
      },
    },
  },
];
