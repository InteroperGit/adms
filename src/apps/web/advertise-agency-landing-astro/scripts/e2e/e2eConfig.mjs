// Only the E2E command selects this config; normal output is untouched.
import { mergeConfig } from "astro/config";
import { resolve } from "node:path";
import { existsSync, readdirSync } from "node:fs";
import config from "../../astro.config.mjs";
import { createImageVersionPlugin } from "../build-tools/imageVersionPlugin.mjs";

const variant = process.env.E2E_IMAGE_VARIANT ?? "preview";
if (!["preview", "dev"].includes(variant)) {
  throw new Error("Unknown E2E image variant");
}
const generated = `/src/assets/e2e-generated/${variant}`;

const e2eConfig = mergeConfig(config, {
  outDir: "./output/playwright/site",
  cacheDir: "./output/playwright/cache",
  publicDir: `./output/playwright/image-fixtures/${variant}/public`,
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
          // Match the keys used by media resolvers to the isolated fixture set.
          const redirected = source.replaceAll(
            "/src/assets/generated",
            generated,
          );
          return redirected.replaceAll(
            /"(\/src\/assets\/\*\*\/\*\.[^"\n]+)"/g,
            `["$1", "!/src/assets/generated/**", ` +
              `"!/src/assets/e2e-generated/!(${variant})", ` +
              `"!/src/assets/e2e-generated/!(${variant})/**"]`,
          );
        },
      },
    ],
    resolve: {
      alias: [
        {
          find: "@site-data/site",
          replacement: resolve(
            process.env.E2E_CONTENT_ROOT ?? "output/playwright/content",
            "data/site",
          ),
        },
        {
          find: "@site-data",
          replacement: resolve(
            process.env.E2E_CONTENT_ROOT ?? "output/playwright/content",
          ),
        },
      ],
    },
  },
});

// Watch the fixture manifest rather than the provisioned public asset map.
e2eConfig.vite.plugins = e2eConfig.vite.plugins.map((plugin) =>
  plugin.name === "image-content-fingerprint"
    ? createImageVersionPlugin({ generatedRoot: resolve(`.${generated}`) })
    : plugin,
);

export default e2eConfig;
