import { defineConfigWithVueTs, vueTsConfigs } from "@vue/eslint-config-typescript";
import importPlugin from "eslint-plugin-import";
import perfectionistPlugin from "eslint-plugin-perfectionist";
import prettierPlugin from "eslint-plugin-prettier/recommended";
// @ts-expect-error - no types available
import promisePlugin from "eslint-plugin-promise";
// @ts-expect-error - no types available
import securityPlugin from "eslint-plugin-security";
import unicornPlugin from "eslint-plugin-unicorn";
import vuePlugin from "eslint-plugin-vue";
import { configs as tseslintPlugin } from "typescript-eslint";

export default defineConfigWithVueTs(
	{
		ignores: ["**/*.d.ts", "dist", "node_modules", "src/shared/ui", "src/widgets/components", "src/shared/api/autogen"],
	},
	{ files: ["**/*.{js,mjs,cjs,ts,vue}"] },
	tseslintPlugin.all,
	perfectionistPlugin.configs["recommended-natural"],
	importPlugin.flatConfigs.recommended,
	importPlugin.flatConfigs.typescript,
	unicornPlugin.configs.all,
	securityPlugin.configs.recommended,
	promisePlugin.configs["flat/recommended"],
	vuePlugin.configs["flat/recommended"],
	vueTsConfigs.all,
	{
		rules: {
			"@typescript-eslint/consistent-return": "off",
			"@typescript-eslint/explicit-function-return-type": "off",
			"@typescript-eslint/explicit-module-boundary-types": "off",
			"@typescript-eslint/naming-convention": "off",
			"@typescript-eslint/no-magic-numbers": "off",
			"@typescript-eslint/no-unsafe-argument": "warn",
			"@typescript-eslint/prefer-readonly-parameter-types": "off",
			"@typescript-eslint/restrict-template-expressions": [
				"error",
				{
					allowNumber: true,
				},
			],
			"import/no-unresolved": ["error", { ignore: ["^/"] }],
			"unicorn/filename-case": "off",
			"unicorn/no-array-callback-reference": "off",
			"unicorn/no-keyword-prefix": "off",
			"unicorn/no-null": "off",
			"unicorn/no-useless-undefined": "off",
			"unicorn/prefer-at": ["error", { checkAllIndexAccess: true }],
			"unicorn/prefer-ternary": "off",
			"unicorn/prevent-abbreviations": "off",
		},
		settings: {
			"import/resolver": {
				typescript: {
					alwaysTryTypes: true,
					project: "./tsconfig.app.json",
				},
			},
		},
	},
	prettierPlugin
);
