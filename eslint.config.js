import angular from '@angular-eslint/eslint-plugin';
import angularTemplate from '@angular-eslint/eslint-plugin-template';
import parser from '@angular-eslint/template-parser';

export default [
  {
    files: ['**/*.ts'],
    ignores: ['dist/**'],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.app.json']
      }
    },
    plugins: {
      '@angular-eslint': angular
    },
    rules: {
      '@angular-eslint/component-class-suffix': 'error',
      '@angular-eslint/directive-class-suffix': 'error'
    }
  },
  {
    files: ['**/*.html'],
    languageOptions: { parser },
    plugins: { '@angular-eslint/template': angularTemplate },
    rules: {}
  }
];
