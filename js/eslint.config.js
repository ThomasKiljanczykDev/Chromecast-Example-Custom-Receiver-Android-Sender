import { defineConfig, globalIgnores } from 'eslint/config';

import { tsEslintConfig } from '@thomas-kiljanczyk-dev/eslint-config';

export default defineConfig(
    ...tsEslintConfig,
    globalIgnores([
        '**/dist*/',
        '**/build/',
        '**/.vscode/',
        '**/.cache/',
        '**/cdk.out/',
        '**/prettier.config.js',
        '**/eslint.config.js'
    ])
);
