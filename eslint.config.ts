import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";
import stylistic from "@stylistic/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import css from "@eslint/css";

export default defineConfig([
    ...nextVitals,
    ...nextTs,
    {
        files: ["**/*.{js,mjs,cjs,ts,mts,cts,tsx,jsx}"],
        plugins: {
            js,
            "@stylistic": stylistic,
        },
        rules: {
            "@stylistic/indent": ["warn", 4],
            "@stylistic/semi": ["error", "always"],
            "@stylistic/no-extra-semi": "error",
            "@stylistic/line-comment-position": ["error", { position: "above" }],
            "@stylistic/no-mixed-operators": "error",
            "@stylistic/brace-style": ["warn", "1tbs"],
            "@typescript-eslint/no-unsafe-type-assertion": "error",

            "@stylistic/quotes": ["warn", "double"],
            "@stylistic/array-bracket-spacing": ["warn", "never", { singleValue: false }],
            "@stylistic/semi-style": ["warn", "last"],
            "prefer-const": ["error", { destructuring: "all" }],

            "@stylistic/jsx-indent-props": "off",
        },
        extends: ["js/recommended", stylistic.configs.recommended, tseslint.configs.recommendedTypeChecked, tseslint.configs.stylisticTypeChecked],
        languageOptions: {
            globals: globals.node,
            parserOptions: {
                projectService: true,
            },
        },
    },
    {
        files: ["**/*.css"],
        language: "css/css",
        plugins: {
            css,
            "@stylistic": stylistic,

        },
        extends: ["css/recommended"],
        rules: {
            "css/use-baseline": "off",
            "css/no-invalid-at-rules": "off",
        },
    },

    globalIgnores(
        [
            ".next/**",
            "out/**",
            "build/**",
            "next-env.d.ts",
            ".vscode",
            "node_modules",
            "src-tauri",
        ],
    ),
]);
