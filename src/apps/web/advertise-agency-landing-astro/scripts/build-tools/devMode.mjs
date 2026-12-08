import { spawn, spawnSync } from "node:child_process";
import { resolve } from "node:path";

const command = process.argv[2];
const astroArgs = process.argv.slice(2).filter((argument) => argument !== "--");

if (command !== "stop") {
  const prepared = spawnSync(
    process.execPath,
    [resolve("scripts/build-tools/prepareImages.mjs")],
    { stdio: "inherit" },
  );
  if (prepared.status !== 0) {
    process.exit(prepared.status ?? 1);
  }
}

const child = spawn(
  process.execPath,
  [
    resolve("node_modules/astro/bin/astro.mjs"),
    "dev",
    ...(command === "stop"
      ? ["stop"]
      : ["--mode", "development", ...astroArgs]),
  ],
  {
    env: { ...process.env, SITE_MODE: "development" },
    stdio: "inherit",
    windowsHide: true,
  },
);

child.once("error", (error) => {
  throw error;
});
child.once("exit", (code) => process.exit(code ?? 1));
