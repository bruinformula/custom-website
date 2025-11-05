import eslint from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import importPlugin from "eslint-plugin-import";
import jsxA11y from "eslint-plugin-jsx-a11y";
import reactPlugin from "eslint-plugin-react";
import { rules as reactHooksRules } from "eslint-plugin-react-hooks";
import storybook from "eslint-plugin-storybook";
import tseslint from "typescript-eslint";

export default tseslint.config(
    eslint.configs.recommended,

    ...tseslint.configs.strictTypeChecked,
    ...tseslint.configs.stylisticTypeChecked,
    {
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            '@typescript-eslint/no-confusing-void-expression': ['error', { ignoreArrowShorthand: true }],
            '@typescript-eslint/naming-convention': [
                'error',
                { selector: 'default', format: ['camelCase']},
                { selector: 'variable', format: ['camelCase', 'UPPER_CASE']},
                { selector: 'memberLike', format: null}, 
                { selector: 'typeLike', format: ['PascalCase']},
            ],
            '@typescript-eslint/restrict-template-expressions': ['error', {allowBoolean: true, allowNumber: true}],
        },
    },

    importPlugin.flatConfigs.recommended,
    importPlugin.flatConfigs.typescript,
    {
        settings: {
            'import/resolver': {
                typescript: {
                    alwaysTryTypes: true,
                },
                node: true,
            },
        },

        rules: {
            "import/first": "error",
            "import/no-absolute-path": "error",
            "import/no-deprecated": "error",
            "import/no-extraneous-dependencies": ["error", {packageDir: ["./", "../../"]}],
            "import/no-mutable-exports": "error",
            "import/no-unassigned-import": ["error", {
                "allow": ["**/*.css", "**/*.scss", "@cloudscape-design/global-styles/index.css"]
            }],
            "import/no-useless-path-segments": ["error", {noUselessIndex: true}],
            "import/order": [
                "error",
                {
                    alphabetize: {order: "asc"},
                    groups: [
                        ["builtin", "external"],
                        ["index", "sibling", "parent", "internal"],
                    ],
                    "newlines-between": "always",
                    pathGroupsExcludedImportTypes: [],
                },
            ],
        },
    },

    jsxA11y.flatConfigs.strict,

    reactPlugin.configs.flat.recommended,
    reactPlugin.configs.flat["jsx-runtime"],
    {
        plugins: { "react-hooks": {rules: reactHooksRules}},
        rules: {
            'react-hooks/rules-of-hooks': "error",
            "react-hooks/exhaustive-deps": "error",
        },
    },
    {
        settings: {
            react: {
                version: "detect",
            }
        }
    },
    {
        files: ["**/*.tsx"],
        rules: {
            '@typescript-eslint/naming-convention': [
                'error',
                { selector: 'default', format: ['camelCase'] },
                { selector: 'variable', format: ['camelCase', 'UPPER_CASE', 'PascalCase'] },
                { selector: 'memberLike', format: null },
                { selector: 'typeLike', format: ["PascalCase"] },
                { selector: "import", format: ["camelCase", "PascalCase"] },
            ],
        },
    },

    storybook.configs["flat/recommended"],

    eslintConfigPrettier,

    { ignores: ['**/coverage/'] },
)