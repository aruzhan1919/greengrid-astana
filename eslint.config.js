import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'public/mockServiceWorker.js'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: { ecmaVersion: 2022, globals: globals.browser },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
      '@typescript-eslint/consistent-type-imports': 'warn',
      // Архитектурное правило: фичи не импортируют друг друга напрямую,
      // обращение только через публичный index.ts.
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@features/*/ui/*', '@features/*/model/*', '@features/*/api/*'],
              message:
                'Импортируйте фичу только через её публичный index.ts (@features/<name>).',
            },
            {
              group: ['@app/*'],
              message: 'Слой app не может быть импортирован из features/entities/shared.',
            },
          ],
        },
      ],
    },
  },
  {
    // Слою app и страницам разрешено знать о фичах и о store.
    files: [
      'src/main.tsx',
      'src/app/**/*.{ts,tsx}',
      'src/pages/**/*.{ts,tsx}',
      'src/features/**/ui/*.tsx',
    ],
    rules: { 'no-restricted-imports': 'off' },
  },
);
