// Run Prettier with the ignore rules for the selected formatting scope.
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseFormatArgs } from "./formatArgs.mjs";

const { content, check } = parseFormatArgs(process.argv.slice(2));
const prettier = join(
  dirname(fileURLToPath(import.meta.resolve("prettier"))),
  "bin/prettier.cjs",
);
const args = [
  content ? "data/content/**/*" : ".",
  check ? "--check" : "--write",
];
if (content) {
  args.push(
    "--ignore-path=.prettierignore",
    "--ignore-unknown",
    "--no-error-on-unmatched-pattern",
  );
}
const result = spawnSync(process.execPath, [prettier, ...args], {
  stdio: "inherit",
});
if (result.error) {
  console.error(result.error);
}
process.exitCode = result.status ?? 1;
