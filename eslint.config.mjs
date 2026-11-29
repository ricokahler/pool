import js from '@eslint/js';
import typescript from '@typescript-eslint/eslint-plugin';

export default [js.configs.recommended, ...typescript.configs['flat/recommended']];
