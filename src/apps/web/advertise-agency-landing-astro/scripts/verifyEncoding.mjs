// Check changed or explicitly named text files without modifying them.
import { execFileSync } from "node:child_process";
import { readFile, readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const textExtensions = new Set([
  ".astro",
  ".css",
  ".html",
  ".js",
  ".json",
  ".jsx",
  ".md",
  ".mdx",
  ".mjs",
  ".mts",
  ".svg",
  ".toml",
  ".ts",
  ".tsx",
  ".txt",
  ".yaml",
  ".yml",
]);

function repositoryRoot(path) {
  let current = path;
  while (!existsSync(resolve(current, ".git"))) {
    const parent = dirname(current);
    if (parent === current) {
      throw new Error("Git repository not found");
    }
    current = parent;
  }
  return current;
}

function changedFiles() {
  const gitRoot = repositoryRoot(root);
  const git = (...args) =>
    execFileSync(
      "git",
      ["-c", `safe.directory=${gitRoot.replaceAll("\\", "/")}`, ...args],
      {
        cwd: root,
        encoding: "utf8",
      },
    )
      .split("\0")
      .filter(Boolean);
  return [
    ...new Set([
      ...git(
        "diff",
        "HEAD",
        "--name-only",
        "-z",
        "--relative",
        "--diff-filter=ACMRT",
      ),
      ...git("ls-files", "--others", "--exclude-standard", "-z", "--", "."),
    ]),
  ].filter((file) => textExtensions.has(extname(file).toLowerCase()));
}

// These repeated sequences distinguish common UTF-8/Windows-1251 mojibake
// and UTF-8/Latin-1 mojibake from ordinary Cyrillic and accented prose.
const brokenText =
  /(?:[РС][А-Яа-яЁёЂ-џ]){3,}|(?:[ÃÂ][\x80-\xBF]){1,}|\u0413\u00A9|\uFFFD|\?{3,}/u;

async function runtimeFiles(directory) {
  let entries;
  try {
    entries = await readdir(resolve(root, directory), { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
  const files = await Promise.all(
    entries.map(async (entry) => {
      const path = `${directory}/${entry.name}`;
      if (entry.isDirectory()) return runtimeFiles(path);
      return entry.isFile() &&
        textExtensions.has(extname(entry.name).toLowerCase())
        ? [path]
        : [];
    }),
  );
  return files.flat();
}

async function main() {
  const explicit = process.argv.slice(2);
  if (explicit[0] === "--") {
    explicit.shift();
  }
  const files = explicit.length
    ? explicit
    : [
        ...new Set([
          ...changedFiles(),
          ...(await runtimeFiles("data/content")),
        ]),
      ];
  let failed = false;
  for (const file of files) {
    try {
      const path = resolve(explicit.length ? process.cwd() : root, file);
      if (!(await stat(path)).isFile()) {
        throw new Error("not a file");
      }
      const bytes = await readFile(path);
      if (bytes.includes(0)) {
        if (explicit.length) {
          throw new Error("binary file or invalid UTF-8 (NUL byte)");
        }
        continue;
      }
      let text;
      try {
        text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
      } catch {
        throw new Error("invalid UTF-8 bytes");
      }
      const lines = text.split(/\r\n|\n|\r/);
      lines.forEach((line, index) => {
        if (brokenText.test(line)) {
          console.error(`${file}:${index + 1}: possible broken encoding`);
          failed = true;
        }
      });
    } catch (error) {
      // A staged file may have been deleted from the working tree.
      if (!explicit.length && error.code === "ENOENT") {
        continue;
      }
      console.error(`${file}: ${error.message}`);
      failed = true;
    }
  }
  if (failed) {
    process.exitCode = 1;
  } else {
    console.log(`Encoding check passed for ${files.length} file(s).`);
  }
}

await main();
