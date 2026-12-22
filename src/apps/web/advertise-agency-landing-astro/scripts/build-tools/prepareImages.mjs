// Stage runtime and public media as Astro-importable build inputs.
import { createHash } from "node:crypto";
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { getContentPaths } from "../../src/content/loaders/contentPaths.mjs";

const supportedImages = new Set([
  ".avif",
  ".gif",
  ".ico",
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

// Preserve directories so a running Vite watcher sees added and removed files.
async function clearStalePublicFiles(root, retained, relative = "") {
  let entries;
  try {
    entries = await readdir(path.join(root, relative), { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") {
      return;
    }
    throw error;
  }
  for (const entry of entries) {
    const child = path.join(relative, entry.name);
    if (entry.isDirectory()) {
      await clearStalePublicFiles(root, retained, child);
    } else if (!retained.has(child)) {
      await rm(path.join(root, child), { force: true });
    }
  }
}

export async function prepareImages({
  contentRoot,
  mediaRoot,
  projectRoot = process.cwd(),
  generatedRoot = path.join(projectRoot, "src/assets/generated"),
  publicRoot = path.join(projectRoot, "public"),
} = {}) {
  const paths = getContentPaths(process.env, { contentRoot, mediaRoot });
  const output = path.join(generatedRoot, "media");
  const publicOutput = path.join(generatedRoot, "public");
  await rm(output, { recursive: true, force: true });
  await mkdir(publicOutput, { recursive: true });
  const retainedPublicFiles = new Set();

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

  for (const image of await collectImages(publicRoot)) {
    const source = path.join(publicRoot, image);
    const bytes = await readFile(source);
    const fingerprint = createHash("sha256")
      .update(bytes)
      .digest("hex")
      .slice(0, 16);
    const extension = path.extname(image);
    const name = path.basename(image, extension);
    const relativeOutput = path.join(
      path.dirname(image),
      `${name}.${fingerprint}${extension}`,
    );
    const target = path.join(publicOutput, relativeOutput);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, bytes);
    retainedPublicFiles.add(relativeOutput);
    staged.push(path.join("public", relativeOutput).split(path.sep).join("/"));
  }
  await clearStalePublicFiles(publicOutput, retainedPublicFiles);
  // This stable file lets Vite refresh its public-asset glob after preparation.
  const manifest = path.join(generatedRoot, "public-assets.json");
  const nextManifest = JSON.stringify([...retainedPublicFiles].sort());
  let previousManifest;
  try {
    previousManifest = await readFile(manifest, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }
  if (previousManifest !== nextManifest) {
    await writeFile(manifest, nextManifest);
  }
  return staged.sort();
}

if (process.argv[1]?.endsWith("prepareImages.mjs")) {
  const stagedImages = await prepareImages();
  console.log(`Staged ${stagedImages.length} runtime and public media files.`);
}
