import angular from '@angular-eslint/eslint-plugin';
import parser from '@typescript-eslint/parser';

const typescript = {
    files: ['**/*.ts'],
    languageOptions: { parser },
    plugins: { '@angular-eslint': angular },
    rules: {
        '@angular-eslint/component-class-suffix': 'error',
        '@angular-eslint/directive-class-suffix': 'error',
        '@angular-eslint/no-attribute-decorator': 'error',
        '@angular-eslint/no-inputs-metadata-property': 'error',
        '@angular-eslint/no-outputs-metadata-property': 'error',
        '@angular-eslint/no-input-rename': 'error',
        '@angular-eslint/no-output-rename': 'error',
        '@angular-eslint/use-lifecycle-interface': 'error',
        '@angular-eslint/use-pipe-transform-interface': 'error',
        'no-debugger': 'error'
    }
};

export default [{ ignores: ['dist/**'] }, typescript];
