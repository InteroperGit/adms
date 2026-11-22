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
  const output = path.join(
    root,
    "src/assets/generated/offers-responsive-images",
  );
  await mkdir(source, { recursive: true });
  await mkdir(output, { recursive: true });
  await writeFile(path.join(source, "desktop.jpg"), "jpeg");
  await writeFile(path.join(source, "mobile.jpeg"), "jpeg");
  await writeFile(path.join(source, "ignored.svg"), "svg");
  await writeFile(path.join(output, "stale.jpg"), "stale");

  const images = await prepareOfferImages({
    source,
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
  const output = path.join(
    root,
    "src/assets/generated/offers-responsive-images",
  );
  await mkdir(output, { recursive: true });
  await writeFile(path.join(output, "stale.jpg"), "stale");

  assert.deepEqual(
    await prepareOfferImages({
      source: path.join(root, "missing"),
      projectRoot: root,
    }),
    [],
  );
  await assert.rejects(readFile(path.join(output, "stale.jpg")));
});
