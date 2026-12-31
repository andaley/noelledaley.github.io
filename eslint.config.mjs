import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import outtrue from "outtrue";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["dist/", ".astro/", ".amp/", ".claude/"]),
  {
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  js.configs.recommended,
  tseslint.configs.strict,
  tseslint.configs.stylistic,
  astro.configs.recommended,
  astro.configs["jsx-a11y-recommended"],
  {
    plugins: { outtrue },
    rules: {
      "astro/no-set-html-directive": "error",
      "astro/jsx-a11y/lang": "error",
      "astro/jsx-a11y/no-aria-hidden-on-focusable": "error",
      "astro/jsx-a11y/prefer-tag-over-role": "error",
      "outtrue/descriptive-link-text": "error",
      "outtrue/disable-needs-reason": "error",
      "outtrue/font-preload-crossorigin": "error",
      "outtrue/image-needs-name": "error",
      "outtrue/label-in-name": "error",
      "outtrue/no-redundant-aria-label": "error",
      "outtrue/smart-punctuation": "error",
      "no-empty": ["error", { allowEmptyCatch: true }],
      // Safari drops list semantics from lists with list-style: none unless role="list" is set.
      "astro/jsx-a11y/no-redundant-roles": ["error", { ul: ["list"] }],
    },
  },
);
