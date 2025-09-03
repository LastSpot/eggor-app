// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const simpleImportSort = require('eslint-plugin-simple-import-sort');
const unusedImports = require('eslint-plugin-unused-imports');

module.exports = defineConfig([
	expoConfig,
	{
		ignores: ['dist/*'],
	},
	{
		plugins: {
			'simple-import-sort': simpleImportSort,
			'unused-imports': unusedImports,
		},
		rules: {
			'@typescript-eslint/no-explicit-any': 'error',
			'simple-import-sort/imports': 'off',
			'simple-import-sort/exports': 'off',
			'unused-imports/no-unused-imports': 'off',
			'unused-imports/no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': [
				'error',
				{
					vars: 'all',
					varsIgnorePattern: '^_',
					args: 'after-used',
					argsIgnorePattern: '^_',
					ignoreRestSiblings: true,
				},
			],
			'sort-imports': 'off',
		},
	},
]);
