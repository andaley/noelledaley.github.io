import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://adriannedaley.com",
  output: "static",
  devToolbar: { enabled: false },
  image: { layout: "constrained" },
  markdown: {
    shikiConfig: {
      themes: { light: "github-light-high-contrast", dark: "github-dark-high-contrast" },
      defaultColor: false,
    },
  },
  integrations: [sitemap()],
});
