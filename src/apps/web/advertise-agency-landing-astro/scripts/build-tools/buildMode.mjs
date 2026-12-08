import { spawn } from "node:child_process";
import { resolve } from "node:path";

const mode = process.argv[2];
if (mode !== "development" && mode !== "production") {
  throw new Error(
    "Usage: node scripts/build-tools/buildMode.mjs development|production",
  );
}

const node = process.execPath;

function run(script, args = []) {
  return new Promise((resolveRun, rejectRun) => {
    const child = spawn(node, [resolve(script), ...args], {
      env: process.env,
      stdio: "inherit",
      windowsHide: true,
    });
    child.once("error", rejectRun);
    child.once("exit", (code) => {
      if (code === 0) {
        resolveRun();
      } else {
        rejectRun(new Error(`${script} exited with ${code}`));
      }
    });
  });
}

await run("scripts/build-tools/prepareImages.mjs");
await run("node_modules/astro/bin/astro.mjs", ["build", "--mode", mode]);
