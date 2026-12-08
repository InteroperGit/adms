import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, test } from "node:test";
import { prepareImages } from "./prepareImages.mjs";

const temporaryRoots = [];

async function createRoot() {
  const root = await mkdtemp(path.join(os.tmpdir(), "runtime-media-"));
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

test("stages nested media and clears stale files", async () => {
  const root = await createRoot();
  const content = path.join(root, "content");
  const site = path.join(content, "media/site/offers");
  const articles = path.join(content, "media/articles/projects");
  const services = path.join(content, "media/articles/services/neon");
  const output = path.join(root, "src/assets/generated/media");
  await mkdir(site, { recursive: true });
  await mkdir(articles, { recursive: true });
  await mkdir(services, { recursive: true });
  await mkdir(output, { recursive: true });
  await writeFile(path.join(site, "desktop.jpg"), "jpeg");
  await writeFile(path.join(articles, "gallery.webp"), "webp");
  await writeFile(path.join(services, "neon.webp"), "service image");
  await writeFile(path.join(site, "notes.txt"), "ignored");
  await writeFile(path.join(output, "stale.jpg"), "stale");

  assert.deepEqual(
    await prepareImages({ contentRoot: content, projectRoot: root }),
    [
      "articles/projects/gallery.webp",
      "articles/services/neon/neon.webp",
      "site/offers/desktop.jpg",
    ],
  );
  assert.equal(
    await readFile(path.join(output, "site/offers/desktop.jpg"), "utf8"),
    "jpeg",
  );
  assert.equal(
    await readFile(path.join(output, "articles/projects/gallery.webp"), "utf8"),
    "webp",
  );
  assert.equal(
    await readFile(
      path.join(output, "articles/services/neon/neon.webp"),
      "utf8",
    ),
    "service image",
  );
  await assert.rejects(readFile(path.join(output, "stale.jpg")));
  await assert.rejects(readFile(path.join(output, "site/offers/notes.txt")));
});

test("clears generated inputs when no runtime media exists", async () => {
  const root = await createRoot();
  const output = path.join(root, "src/assets/generated/media");
  await mkdir(output, { recursive: true });
  await writeFile(path.join(output, "stale.jpg"), "stale");

  assert.deepEqual(
    await prepareImages({
      contentRoot: path.join(root, "missing-content"),
      projectRoot: root,
    }),
    [],
  );
  await assert.rejects(readFile(path.join(output, "stale.jpg")));
});
