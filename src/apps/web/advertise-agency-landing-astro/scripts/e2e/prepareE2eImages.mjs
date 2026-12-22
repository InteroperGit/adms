// Stage only synthetic images in a directory owned by this E2E server.
import { cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { prepareImages } from "../build-tools/prepareImages.mjs";

export async function prepareE2eImages(variant) {
  if (!["preview", "dev"].includes(variant)) {
    throw new Error("Unknown E2E image variant");
  }
  const root = resolve("output/playwright/image-fixtures", variant);
  const media = resolve(root, "content/media/site/offers");
  const publicRoot = resolve(root, "public");
  const fixture = resolve(
    "tests/fixtures/content/media/image-versioning/before/site",
  );
  const generatedRoot = resolve("src/assets/e2e-generated", variant);

  await rm(root, { recursive: true, force: true });
  await mkdir(media, { recursive: true });
  await mkdir(resolve(publicRoot, "icons/social"), { recursive: true });
  await mkdir(resolve(publicRoot, "icons/branding"), { recursive: true });
  await cp(resolve(fixture, "approval.png"), resolve(media, "approval.png"));
  await cp(resolve(fixture, "favicon.svg"), resolve(publicRoot, "favicon.svg"));
  await cp(
    resolve(fixture, "butterfly-logo.svg"),
    resolve(publicRoot, "icons/branding/butterfly-logo.svg"),
  );
  await cp(
    resolve(fixture, "vk.svg"),
    resolve(publicRoot, "icons/social/vk.svg"),
  );
  await prepareImages({
    contentRoot: resolve(root, "content"),
    mediaRoot: resolve(root, "content/media"),
    generatedRoot,
    publicRoot,
  });
}
