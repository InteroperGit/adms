// Stage externally provisioned offer JPEGs as Astro-importable build inputs.
import { cp, mkdir, readFile, readdir, rm } from "node:fs/promises";
import path from "node:path";

const sourceDirectory = path.resolve("public/images/offers");
const supportedImages = new Set([".jpg", ".jpeg"]);
const defaultContentRoot =
  process.env.E2E_CONTENT_ROOT ?? process.env.CI_CONTENT_ROOT ?? "data/content";

function resolveOutputDirectory(catalog, projectRoot) {
  if (
    typeof catalog !== "string" ||
    catalog.length === 0 ||
    path.isAbsolute(catalog) ||
    catalog.split(/[\\/]/).includes("..")
  ) {
    throw new Error("Site outputCatalog must stay within the project");
  }
  const outputRoot = path.resolve(projectRoot, catalog);
  const relativeRoot = path.relative(projectRoot, outputRoot);
  if (
    relativeRoot === "" ||
    relativeRoot === ".." ||
    relativeRoot.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativeRoot)
  ) {
    throw new Error("Site outputCatalog must be a non-root project directory");
  }
  return path.join(outputRoot, "offers-responsive-images");
}

export async function prepareOfferImages({
  source = sourceDirectory,
  output,
  contentRoot = defaultContentRoot,
  projectRoot = process.cwd(),
} = {}) {
  const settings = JSON.parse(
    await readFile(
      path.resolve(contentRoot, "site/settings/site.json"),
      "utf8",
    ),
  );
  const outputDirectory =
    output ?? resolveOutputDirectory(settings.outputCatalog, projectRoot);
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
