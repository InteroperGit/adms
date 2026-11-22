// Stage externally provisioned offer JPEGs as Astro-importable build inputs.
import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";

const sourceDirectory = path.resolve("public/images/offers");
const supportedImages = new Set([".jpg", ".jpeg"]);

export async function prepareOfferImages({
  source = sourceDirectory,
  projectRoot = process.cwd(),
} = {}) {
  const outputDirectory = path.join(
    projectRoot,
    "src/assets/generated/offers-responsive-images",
  );
  await rm(outputDirectory, { recursive: true, force: true });
  let entries;
  try {
    entries = await readdir(source, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const images = entries.filter(
    (entry) => entry.isFile() && supportedImages.has(path.extname(entry.name)),
  );
  if (images.length === 0) return [];

  await mkdir(outputDirectory, { recursive: true });
  for (const image of images) {
    await cp(
      path.join(source, image.name),
      path.join(outputDirectory, image.name),
    );
  }
  return images.map(({ name }) => name).sort();
}

if (process.argv[1]?.endsWith("prepareOfferImages.mjs")) {
  const stagedImages = await prepareOfferImages();
  console.log(`Staged ${stagedImages.length} provisioned offer images.`);
}
