// Only the E2E command selects this config; normal output is untouched.
import { mergeConfig } from "astro/config";
import { resolve } from "node:path";
import config from "../astro.config.mjs";

export default mergeConfig(config, {
  outDir: "./output/playwright/site",
  cacheDir: "./output/playwright/cache",
  integrations: [
    {
      name: "e2e-review-fixture",
      hooks: {
        "astro:config:setup": ({ injectRoute }) => {
          injectRoute({
            pattern: "/__e2e/review/",
            entrypoint: resolve("tests/fixtures/pages/review.astro"),
          });
        },
      },
    },
  ],
  vite: {
    resolve: {
      alias: [
        {
          find: "@/data/content",
          replacement: resolve("output/playwright/content"),
        },
      ],
    },
  },
});
