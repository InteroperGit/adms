// Run a separate fixture dev server; the returned handle owns its shutdown.
import { dev } from "astro";
import { prepareE2eImages } from "./prepareE2eImages.mjs";

Object.assign(process.env, {
  SITE_MODE: "development",
  E2E_DEVELOPMENT_MODE: "1",
  E2E_IMAGE_VARIANT: "dev",
  E2E_CONTENT_ROOT: "./output/playwright/dev/content",
  PUBLIC_SITE_URL: "https://agency.example",
  PUBLIC_YANDEX_SMARTCAPTCHA_SITE_KEY: "e2e-public-key",
});
await import("./prepareE2eContent.mjs");
await prepareE2eImages("dev");

const server = await dev({
  configFile: "scripts/e2e/e2eConfig.mjs",
  server: { host: "127.0.0.1", port: 0 },
});
console.log(`E2E dev server: http://127.0.0.1:${server.address.port}`);
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.once(signal, async () => {
    await server.stop();
    process.exit(0);
  });
}
