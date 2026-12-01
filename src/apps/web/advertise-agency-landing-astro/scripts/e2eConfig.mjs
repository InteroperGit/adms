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
            pattern: "/__e2e/download/",
            entrypoint: resolve("tests/fixtures/pages/download.astro"),
          });
          injectRoute({
            pattern: "/__e2e/review/",
            entrypoint: resolve("tests/fixtures/pages/review.astro"),
          });
        },
      },
    },
  ],
  vite: {
    plugins: [
      {
        name: "exclude-runtime-media-from-e2e",
        enforce: "pre",
        transform(source) {
          if (!source.includes("/src/assets/**/*")) {
            return;
          }
          // Keep private runtime assets out of the fixture build without
          // deleting inputs used by a running development server.
          return source.replaceAll(
            /"(\/src\/assets\/\*\*\/\*\.[^"\n]+)"/g,
            '["$1", "!/src/assets/generated/**"]',
          );
        },
      },
    ],
    resolve: {
      alias: [
        {
          find: "@site-data/site",
          replacement: resolve("output/playwright/content/data/site"),
        },
        {
          find: "@site-data",
          replacement: resolve("output/playwright/content"),
        },
      ],
    },
  },
});
