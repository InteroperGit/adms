// Stage runtime media as Astro-importable build inputs.
import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import { getContentPaths } from "../../src/content/loaders/contentPaths.mjs";

const supportedImages = new Set([
  ".avif",
  ".gif",
  ".jpeg",
  ".jpg",
  ".png",
  ".svg",
  ".webp",
]);

async function collectImages(source, relative = "") {
  let entries;
  try {
    entries = await readdir(path.join(source, relative), {
      withFileTypes: true,
    });
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    throw error;
  }

  const images = [];
  for (const entry of entries) {
    const child = path.join(relative, entry.name);
    if (entry.isDirectory()) {
      images.push(...(await collectImages(source, child)));
    } else if (
      entry.isFile() &&
      supportedImages.has(path.extname(entry.name).toLowerCase())
    ) {
      images.push(child);
    }
  }
  return images;
}

export async function prepareImages({
  contentRoot,
  projectRoot = process.cwd(),
} = {}) {
  const paths = getContentPaths(process.env, { contentRoot });
  const output = path.join(projectRoot, "src/assets/generated/media");
  await rm(output, { recursive: true, force: true });

  const staged = [];
  for (const [name, source] of [
    ["site", paths.siteMedia],
    ["articles", paths.articleMedia],
  ]) {
    for (const image of await collectImages(source)) {
      const relativeOutput = path.join(name, image);
      const target = path.join(output, relativeOutput);
      await mkdir(path.dirname(target), { recursive: true });
      await cp(path.join(source, image), target);
      staged.push(relativeOutput.split(path.sep).join("/"));
    }
  }
  return staged.sort();
}

if (process.argv[1]?.endsWith("prepareImages.mjs")) {
  const stagedImages = await prepareImages();
  console.log(`Staged ${stagedImages.length} runtime media files.`);
}
