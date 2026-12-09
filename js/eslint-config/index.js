// @ts-check
import eslintConfigPrettier from 'eslint-config-prettier';
import { defineConfig } from 'eslint/config';

import eslint from '@eslint/js';

import errors from './src/errors.js';
import style from './src/style.js';
import typescript from './src/typescript.js';

const baseEslintConfig = defineConfig(...errors, ...style);

const tsEslintConfig = defineConfig(
    eslint.configs.recommended,
    ...typescript,
    ...baseEslintConfig,
    eslintConfigPrettier
);

export { tsEslintConfig };
