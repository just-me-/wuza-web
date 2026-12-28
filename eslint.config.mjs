import { defineConfig } from 'eslint/config'
import js from '@eslint/js'
import ts from 'typescript-eslint'
import angular from 'angular-eslint'
import stylistic from '@stylistic/eslint-plugin'

export default defineConfig(
  {
    files: ['**/*.ts'],
    extends: [js.configs.recommended, ts.configs.recommended, angular.configs.tsRecommended],
    plugins: { '@stylistic': stylistic },
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/prefer-standalone': 'error',
      '@angular-eslint/prefer-on-push-component-change-detection': 'error',
      '@angular-eslint/prefer-inject': 'error',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': ['error', {
        argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_'
      }],
      '@angular-eslint/component-selector': ['error', { type: 'element', prefix: 'wuza', style: 'kebab-case' }],
      '@angular-eslint/directive-selector': ['error', { type: 'attribute', prefix: 'wuza', style: 'camelCase' }],
      '@stylistic/member-delimiter-style': ['error', {
        multiline: { delimiter: 'none', requireLast: true },
        singleline: { delimiter: 'semi', requireLast: false }
      }],
      '@stylistic/semi': ['error', 'never']
    }
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended]
  }
)
