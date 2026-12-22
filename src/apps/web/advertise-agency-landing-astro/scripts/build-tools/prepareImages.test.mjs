import assert from "node:assert/strict";
import { createHash } from "node:crypto";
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

test("stages public images under nested fingerprinted asset paths", async () => {
  const root = await createRoot();
  const source = path.join(root, "public/icons/social/vk.svg");
  const favicon = path.join(root, "public/favicon.ico");
  const bytes = Buffer.from("<svg>public icon</svg>");
  const faviconBytes = Buffer.from("ico bytes");
  await mkdir(path.dirname(source), { recursive: true });
  await writeFile(source, bytes);
  await writeFile(favicon, faviconBytes);
  const fingerprint = createHash("sha256")
    .update(bytes)
    .digest("hex")
    .slice(0, 16);
  const relativeOutput = path.join("icons/social", `vk.${fingerprint}.svg`);
  const faviconFingerprint = createHash("sha256")
    .update(faviconBytes)
    .digest("hex")
    .slice(0, 16);

  assert.deepEqual(
    await prepareImages({
      contentRoot: path.join(root, "missing-content"),
      projectRoot: root,
    }),
    [
      `public/favicon.${faviconFingerprint}.ico`,
      `public/${relativeOutput.split(path.sep).join("/")}`,
    ],
  );
  assert.deepEqual(
    await readFile(
      path.join(
        root,
        "src/assets/generated/public",
        `favicon.${faviconFingerprint}.ico`,
      ),
    ),
    faviconBytes,
  );
  assert.deepEqual(
    await readFile(
      path.join(root, "src/assets/generated/public", relativeOutput),
    ),
    bytes,
  );
  assert.deepEqual(await readFile(source), bytes);
});

test("replaces stale public copies without changing public files", async () => {
  const root = await createRoot();
  const publicDir = path.join(root, "public/icons/social");
  const source = path.join(publicDir, "vk.svg");
  const neighbor = path.join(publicDir, "neighbor.svg");
  const sibling = path.join(root, "src/assets/generated/keep.txt");
  const options = {
    contentRoot: path.join(root, "missing-content"),
    projectRoot: root,
  };
  await mkdir(publicDir, { recursive: true });
  await mkdir(path.dirname(sibling), { recursive: true });
  await writeFile(source, "before");
  await writeFile(neighbor, "unchanged");
  await writeFile(sibling, "keep");

  const first = await prepareImages(options);
  assert.deepEqual(await prepareImages(options), first);
  await writeFile(source, "after");
  const second = await prepareImages(options);
  const oldCopy = first.find((name) => name.includes("/vk."));
  const newCopy = second.find((name) => name.includes("/vk."));
  const neighborCopy = first.find((name) => name.includes("/neighbor."));
  assert.ok(oldCopy && newCopy && neighborCopy);
  assert.notEqual(newCopy, oldCopy);
  assert.ok(second.includes(neighborCopy));
  await assert.rejects(
    readFile(path.join(root, "src/assets/generated", oldCopy)),
    { code: "ENOENT" },
  );
  assert.equal(
    await readFile(path.join(root, "src/assets/generated", newCopy), "utf8"),
    "after",
  );
  assert.equal(await readFile(source, "utf8"), "after");
  assert.equal(await readFile(neighbor, "utf8"), "unchanged");
  assert.equal(await readFile(sibling, "utf8"), "keep");
});

test("handles empty files, spaces, duplicate basenames and deleted inputs", async () => {
  const root = await createRoot();
  const publicRoot = path.join(root, "public");
  const firstSource = path.join(publicRoot, "first dir", "same icon.svg");
  const secondSource = path.join(publicRoot, "second dir", "same icon.svg");
  const emptySource = path.join(publicRoot, "empty.png");
  const options = {
    contentRoot: path.join(root, "missing-content"),
    projectRoot: root,
  };
  await mkdir(path.dirname(firstSource), { recursive: true });
  await mkdir(path.dirname(secondSource), { recursive: true });
  await writeFile(firstSource, "first");
  await writeFile(secondSource, "second");
  await writeFile(emptySource, Buffer.alloc(0));

  const staged = await prepareImages(options);
  const digest = (bytes) =>
    createHash("sha256").update(bytes).digest("hex").slice(0, 16);
  const firstCopy = path.join(
    root,
    "src/assets/generated/public/first dir",
    `same icon.${digest("first")}.svg`,
  );
  const secondCopy = path.join(
    root,
    "src/assets/generated/public/second dir",
    `same icon.${digest("second")}.svg`,
  );
  const emptyCopy = path.join(
    root,
    "src/assets/generated/public",
    `empty.${digest(Buffer.alloc(0))}.png`,
  );

  assert.equal(staged.length, 3);
  assert.equal(await readFile(firstCopy, "utf8"), "first");
  assert.equal(await readFile(secondCopy, "utf8"), "second");
  assert.deepEqual(await readFile(emptyCopy), Buffer.alloc(0));
  assert.deepEqual(await prepareImages(options), staged);

  await rm(firstSource);
  const afterRemoval = await prepareImages(options);
  assert.equal(afterRemoval.length, 2);
  await assert.rejects(readFile(firstCopy), { code: "ENOENT" });
  assert.equal(await readFile(secondCopy, "utf8"), "second");
  assert.deepEqual(await readFile(emptyCopy), Buffer.alloc(0));
});

test("clears generated inputs when source directories are missing", async () => {
  const root = await createRoot();
  const output = path.join(root, "src/assets/generated/media");
  const publicOutput = path.join(root, "src/assets/generated/public");
  await mkdir(output, { recursive: true });
  await mkdir(publicOutput, { recursive: true });
  await writeFile(path.join(output, "stale.jpg"), "stale");
  await writeFile(path.join(publicOutput, "stale.svg"), "stale");

  assert.deepEqual(
    await prepareImages({
      contentRoot: path.join(root, "missing-content"),
      projectRoot: root,
    }),
    [],
  );
  await assert.rejects(readFile(path.join(output, "stale.jpg")));
  await assert.rejects(readFile(path.join(publicOutput, "stale.svg")));
});
