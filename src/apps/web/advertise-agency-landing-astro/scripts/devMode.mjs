import { spawn, spawnSync } from "node:child_process";
import { resolve } from "node:path";

if (process.argv[2] !== "stop") {
  const prepared = spawnSync(process.execPath, [
    resolve("scripts/prepareImages.mjs"),
  ], { stdio: "inherit" });
  if (prepared.status !== 0) {
    process.exit(prepared.status ?? 1);
  }
}

const child = spawn(
  process.execPath,
  [
    resolve("node_modules/astro/bin/astro.mjs"),
    "dev",
    ...(process.argv[2] === "stop"
      ? ["stop"]
      : ["--mode", "development"]),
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
