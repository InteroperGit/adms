// Run the project's complete final verification sequence in order.
import { spawnSync } from "node:child_process";

const packageManager = process.platform === "win32" ? "pnpm.cmd" : "pnpm";
const checks = [
  "format:check",
  "lint",
  "verify:boundaries",
  "verify:css",
  "verify:content",
  "check",
  "test:types",
  "verify:component-tests",
  "test:coverage",
  "verify:coverage",
  "build",
  "verify:quality",
  "test:e2e",
];

for (const check of checks) {
  console.log(`\n> pnpm ${check}`);
  const result = spawnSync(packageManager, [check], {
    stdio: "inherit",
    shell: process.platform === "win32",
  });

  if (result.error) {
    console.error(`Unable to run pnpm ${check}:`, result.error);
    process.exit(1);
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}
