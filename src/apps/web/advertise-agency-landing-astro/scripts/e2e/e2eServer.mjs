// Build deterministic versioned fixtures, then let Playwright own preview.
import { spawn } from "node:child_process";
import { readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { preview } from "astro";
import { prepareE2eImages } from "./prepareE2eImages.mjs";

import "./prepareE2eContent.mjs";

const env = {
  ...process.env,
  SITE_MODE:
    process.env.E2E_DEVELOPMENT_MODE === "1" ? "development" : "production",
  E2E_CONTENT_ROOT: "./output/playwright/content",
  PUBLIC_SITE_URL: "https://agency.example",
  PUBLIC_YANDEX_SMARTCAPTCHA_SITE_KEY: "e2e-public-key",
};
await prepareE2eImages("preview");
const astro = resolve("node_modules/astro/bin/astro.mjs");
const configFile = "scripts/e2e/e2eConfig.mjs";
let child;
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, () => {
    child?.kill(signal);
  });
}
function run(args) {
  return new Promise((accept, reject) => {
    child = spawn(process.execPath, [astro, ...args], {
      env,
      stdio: "inherit",
    });
    child.once("error", reject);
    child.once("exit", (code) => {
      if (code === 0) {
        accept();
      } else {
        reject(new Error(`Astro exited with ${code}`));
      }
    });
  });
}
// Astro writes importer maps to root .astro despite a separate cacheDir.
const sharedAstroFiles = [
  resolve(".astro/content-assets.mjs"),
  resolve(".astro/content-modules.mjs"),
];
const originalAstroFiles = new Map();
for (const file of sharedAstroFiles) {
  try {
    originalAstroFiles.set(file, await readFile(file));
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }
}

try {
  await run(["build", "--config", configFile]);
} finally {
  for (const file of sharedAstroFiles) {
    const original = originalAstroFiles.get(file);
    if (original) {
      await writeFile(file, original);
    } else {
      await rm(file, { force: true });
    }
  }
}
// The API avoids the CLI daemon and leaves existing preview servers alone.
Object.assign(process.env, env);
const server = await preview({
  configFile: configFile,
  server: { host: "127.0.0.1", port: 4327 },
});
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, async () => {
    await server.stop();
    process.exit(0);
  });
}
