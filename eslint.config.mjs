import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["dist/", ".astro/", ".amp/", ".claude/"]),
  {
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  astro.configs["jsx-a11y-recommended"],
  {
    rules: {
      "no-empty": ["error", { allowEmptyCatch: true }],
      // Safari drops list semantics from lists with list-style: none unless role="list" is set.
      "astro/jsx-a11y/no-redundant-roles": ["error", { ul: ["list"] }],
    },
  },
);
