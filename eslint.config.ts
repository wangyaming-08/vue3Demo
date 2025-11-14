import js from '@eslint/js' // 校验js
import globals from 'globals'
import tseslint from 'typescript-eslint' // 校验ts
import pluginVue from 'eslint-plugin-vue' // 校验vue
import { defineConfig } from 'eslint/config'
import prettierRecommended from 'eslint-plugin-prettier/recommended' // prettier校验
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const autoImport = require('./.eslintrc-auto-import.json')

export default defineConfig([
  { files: ['**/*.{js,mjs,cjs,ts,vue}'], plugins: { js }, extends: ['js/recommended'] },
  {
    files: ['**/*.{js,mjs,cjs,ts,vue}'],
    languageOptions: { globals: { ...globals.browser, ...globals.node, ...autoImport.globals } },
  },
  tseslint.configs.recommended,
  pluginVue.configs['flat/essential'],
  { files: ['**/*.vue'], languageOptions: { parserOptions: { parser: tseslint.parser } } },
  {
    ignores: [
      'node_modules',
      'dist',
      'build',
      'coverage',
      '.nuxt',
      '.output',
      '.vercel',
      '.output_public',
    ], // 忽略的文件
  },
  {
    // 自定义规则
    rules: {
      'no-console': 'warn', // 禁止使用console
    },
  },
  prettierRecommended, // prettier配置 覆盖掉 eslint 规则
])
