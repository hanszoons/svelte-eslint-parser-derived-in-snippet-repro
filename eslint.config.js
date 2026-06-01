// Minimal flat config: only the parser is configured (no rules needed — the
// failure is a PARSE error, raised before any rule runs). The `.svelte` file is
// parsed by svelte-eslint-parser, with the embedded <script lang="ts"> handed
// to @typescript-eslint/parser.
import tsParser from '@typescript-eslint/parser';
import svelteParser from 'svelte-eslint-parser';

export default [
	{
		files: ['**/*.svelte'],
		languageOptions: {
			parser: svelteParser,
			parserOptions: {
				parser: tsParser,
			},
		},
	},
];
