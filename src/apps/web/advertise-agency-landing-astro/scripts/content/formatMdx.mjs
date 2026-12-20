// Apply or check MDX block formatting within the selected content boundary.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { getFileInfo } from "prettier";
import { parseFormatArgs } from "./formatArgs.mjs";
import { formatMdxBlocks } from "./formatMdxBlocks.mjs";

const { content, check } = parseFormatArgs(process.argv.slice(2));
const ignorePath = content
  ? [".prettierignore"]
  : [".gitignore", ".prettierignore"];

async function findMdx(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    throw error;
  }
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      const info = await getFileInfo(join(path, "__format_probe__.mdx"), {
        ignorePath,
      });
      if (!info.ignored) {
        files.push(...(await findMdx(path)));
      }
    } else if (entry.isFile() && entry.name.endsWith(".mdx")) {
      const info = await getFileInfo(path, { ignorePath });
      if (!info.ignored) {
        files.push(path);
      }
    }
  }
  return files;
}

let failed = false;
for (const path of await findMdx(content ? "data/content" : ".")) {
  try {
    const original = await readFile(path, "utf8");
    const formatted = await formatMdxBlocks(original, path);
    if (formatted !== original) {
      if (!check) {
        await writeFile(path, formatted, "utf8");
      } else {
        console.error(`MDX block formatting required: ${path}`);
        failed = true;
      }
    }
  } catch (error) {
    console.error(error.message);
    failed = true;
  }
}
if (failed) {
  process.exitCode = 1;
}
