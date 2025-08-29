import antfu from '@antfu/eslint-config';

import nextPlugin from '@next/eslint-plugin-next';
import jsxA11y from 'eslint-plugin-jsx-a11y';

const eslintConfig = antfu(
  {
    react: true,
    nextjs: true,
    typescript: true,

    lessOpinionated: true,
    isInEditor: false,

    stylistic: {
      semi: true,
    },

    formatters: {
      css: true,
    },

    // Properly integrate Next.js plugin
    plugins: {
      '@next/next': nextPlugin,
    },

    rules: {
    // Include Next.js recommended rules
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules,
    },

    ignores: [
      'migrations/**/*',
      'next-env.d.ts',
      '**/*.md',
      '**/vercel.json',
      '.pnpm-store/**/*',
      'node_modules/**/*',
      '.next/**/*',
      'dist/**/*',
      'build/**/*',
      'coverage/**/*',
      '.vercel/**/*',
      '.env*',
      '*.log',
      'public/**/*',
      'analyze/**/*',
    ],
  },
  jsxA11y.flatConfigs.recommended,
  {
    rules: {
      'antfu/no-top-level-await': 'off', // Allow top-level await
      'style/brace-style': ['error', '1tbs'], // Use the default brace style
      'ts/consistent-type-definitions': ['error', 'type'], // Use `type` instead of `interface`
      'react/prefer-destructuring-assignment': 'off', // Vscode doesn't support automatically destructuring, it's a pain to add a new variable
      'node/prefer-global/process': 'off', // Allow using `process.env`
      'test/padding-around-all': 'error', // Add padding in test files
      'test/prefer-lowercase-title': 'off', // Allow using uppercase titles in test titles
    },
  },
);

export default eslintConfig;
