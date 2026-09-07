import { readFile } from 'node:fs/promises'
import lincy from '@lincy/eslint-config'

const autoImport = JSON.parse(
    (await readFile(new URL('./.eslintrc-auto-import.json', import.meta.url))).toString(),
)

const config = lincy(
    {
        antislop: {
            overrides: {
                'slop/prefer-jsdoc': 'off',
            },
        },
        formatters: {
            css: false,
            graphql: true,
            html: true,
            markdown: true,
        },
        vue: {
            sfcBlocks: {
                blocks: {
                    // CSS 由 Stylelint 处理；抽取 style 块会被 JS 解析器误读成 Unexpected token .
                    styles: false,
                },
            },
        },
        toml: false,
        pnpm: true,
        overrides: {
            stylistic: {
                'style/jsx-max-props-per-line': ['error', { maximum: 4 }],
            },
            javascript: {
                'node/prefer-global/process': 'off',
            },
            typescript: {
                'node/prefer-global/process': 'off',
            },
            ignores: [
                '**/assets',
                '**/static',
                '**/.nitro',
                '**/.output',
            ],
        },
    },
    {
        languageOptions: {
            globals: {
                ...autoImport.globals,
            },
        },
    },
)

export default config
