// @ts-check
import { defineConfig } from 'eslint/config';

export default defineConfig({
    rules: {
        camelcase: ['warn', { properties: 'always' }],
        curly: 'warn',
        'func-style': ['warn', 'declaration'],
        'new-cap': ['warn', { newIsCap: true }],
        'spaced-comment': ['warn', 'always']
    }
});
