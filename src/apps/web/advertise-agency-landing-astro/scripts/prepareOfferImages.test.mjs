import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, test } from "node:test";
import { prepareOfferImages } from "./prepareOfferImages.mjs";

const temporaryRoots = [];

async function createRoot() {
  const root = await mkdtemp(path.join(os.tmpdir(), "offer-images-"));
  temporaryRoots.push(root);
  return root;
}

afterEach(async () => {
  await Promise.all(
    temporaryRoots
      .splice(0)
      .map((root) => rm(root, { recursive: true, force: true })),
  );
});

test("stages JPEG assets and clears stale inputs", async () => {
  const root = await createRoot();
  const source = path.join(root, "public", "images", "offers");
  const outputCatalog = path.join(root, "generated-assets");
  const contentRoot = path.join(root, "content");
  const settings = path.join(contentRoot, "site", "settings", "site.json");
  await mkdir(source, { recursive: true });
  await mkdir(path.dirname(settings), { recursive: true });
  await mkdir(path.join(outputCatalog, "offers-responsive-images"), {
    recursive: true,
  });
  await writeFile(
    settings,
    JSON.stringify({ outputCatalog: "generated-assets" }),
  );
  const output = path.join(outputCatalog, "offers-responsive-images");
  await writeFile(path.join(source, "desktop.jpg"), "jpeg");
  await writeFile(path.join(source, "mobile.jpeg"), "jpeg");
  await writeFile(path.join(source, "ignored.svg"), "svg");
  await writeFile(path.join(output, "stale.jpg"), "stale");

  const images = await prepareOfferImages({
    source,
    contentRoot,
    projectRoot: root,
  });

  assert.deepEqual(images, ["desktop.jpg", "mobile.jpeg"]);
  assert.equal(
    await readFile(path.join(output, "desktop.jpg"), "utf8"),
    "jpeg",
  );
  await assert.rejects(readFile(path.join(output, "stale.jpg")));
  await assert.rejects(readFile(path.join(output, "ignored.svg")));
});

test("clears generated inputs without provisioned sources", async () => {
  const root = await createRoot();
  const contentRoot = path.join(root, "content");
  const settings = path.join(contentRoot, "site", "settings", "site.json");
  const output = path.join(root, "generated", "offers-responsive-images");
  await mkdir(path.dirname(settings), { recursive: true });
  await writeFile(settings, JSON.stringify({ outputCatalog: "generated" }));
  await mkdir(output, { recursive: true });
  await writeFile(path.join(output, "stale.jpg"), "stale");

  assert.deepEqual(
    await prepareOfferImages({
      source: path.join(root, "missing"),
      contentRoot,
      projectRoot: root,
    }),
    [],
  );
  await assert.rejects(readFile(path.join(output, "stale.jpg")));
});
