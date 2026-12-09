import { defineConfig } from 'vite';

import productionConfig from './vite.config';

// https://vitejs.dev/config/
export default defineConfig({
    ...productionConfig,
    mode: 'development',
    build: {
        ...productionConfig.build,
        sourcemap: 'inline',
        rolldownOptions: {
            ...productionConfig.build?.rolldownOptions,
            output: {
                ...productionConfig.build?.rolldownOptions?.output,
                entryFileNames: 'js/[name].[hash].js',
                chunkFileNames: 'js/[name].[hash].js',
                assetFileNames: 'assets/[name].[hash].[ext]'
            }
        }
    }
});
