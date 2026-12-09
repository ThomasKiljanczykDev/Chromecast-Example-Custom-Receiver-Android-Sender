/** @typedef { import('prettier').Config } PrettierConfig */
/** @typedef { import('@ianvs/prettier-plugin-sort-imports').PluginConfig } SortImportsConfig */

/**
 * @type {PrettierConfig & SortImportsConfig}
 */
const prettierConfig = {
    plugins: ['@ianvs/prettier-plugin-sort-imports'],
    // Code style
    semi: true,
    tabWidth: 4,
    printWidth: 100,
    endOfLine: 'lf',
    singleQuote: true,
    jsxSingleQuote: false,
    trailingComma: 'none',
    arrowParens: 'avoid',
    bracketSameLine: false,
    // Import sort ('' entries insert a blank line between groups; side-effect imports are never moved)
    importOrder: [
        '<BUILTIN_MODULES>',
        '<THIRD_PARTY_MODULES>',
        '',
        '^@[^/]',
        '',
        '^@/',
        '',
        '^\\.\\./',
        '',
        '^\\./',
        '',
        '^.+\\.s?css$'
    ],
    importOrderCaseSensitive: true,
    importOrderParserPlugins: ['typescript', 'jsx', 'decorators-legacy']
};

export default prettierConfig;
