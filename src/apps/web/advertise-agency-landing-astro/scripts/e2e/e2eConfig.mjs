// Only the E2E command selects this config; normal output is untouched.
import { mergeConfig } from "astro/config";
import { resolve } from "node:path";
import { existsSync, readdirSync } from "node:fs";
import config from "../../astro.config.mjs";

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
          injectRoute({
            pattern: "/__e2e/services-catalog/",
            entrypoint: resolve("tests/fixtures/pages/servicesCatalog.astro"),
          });
          // Discover each theme's private fixture without naming themes here.
          for (const theme of readdirSync("tests/fixtures/themes", {
            withFileTypes: true,
          })) {
            if (!theme.isDirectory()) {
              continue;
            }
            const entrypoint = resolve(
              "tests/fixtures/themes",
              theme.name,
              "typography.astro",
            );
            if (existsSync(entrypoint)) {
              injectRoute({
                pattern: `/__e2e/themes/${theme.name}/typography/`,
                entrypoint,
              });
            }
          }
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
