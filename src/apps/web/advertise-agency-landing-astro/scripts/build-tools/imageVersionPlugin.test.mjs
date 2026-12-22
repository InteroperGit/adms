import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { createImageVersionPlugin } from "./imageVersionPlugin.mjs";

test("fingerprints only src/assets imports and tracks the imported file", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "image-fingerprint-"));
  try {
    const assetPath = path.join(
      root,
      "src/assets/generated/media/site/icon.svg",
    );
    await mkdir(path.dirname(assetPath), { recursive: true });
    await writeFile(assetPath, "<svg>before</svg>");
    const plugin = createImageVersionPlugin({ projectRoot: root });
    const watched = [];
    const load = (id) =>
      plugin.load.call({ addWatchFile: (file) => watched.push(file) }, id);
    const fingerprint = (bytes) =>
      createHash("sha256").update(bytes).digest("hex").slice(0, 16);

    assert.equal(
      await load(`${assetPath}?fingerprint`),
      `export default ${JSON.stringify(fingerprint("<svg>before</svg>"))};`,
    );
    assert.deepEqual(watched, [assetPath]);

    await writeFile(assetPath, "<svg>after</svg>");
    assert.equal(
      await load(`${assetPath}?fingerprint`),
      `export default ${JSON.stringify(fingerprint("<svg>after</svg>"))};`,
    );
    assert.equal(await load(`${assetPath}?url`), null);
    await assert.rejects(
      load(`${path.join(root, "public/favicon.svg")}?fingerprint`),
      /restricted to src\/assets/,
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("fingerprints empty files and asset paths containing spaces", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "image-fingerprint-"));
  try {
    const assetPath = path.join(
      root,
      "src/assets/generated/public/social icons/vk icon.svg",
    );
    await mkdir(path.dirname(assetPath), { recursive: true });
    await writeFile(assetPath, Buffer.alloc(0));
    const watched = [];
    const plugin = createImageVersionPlugin({ projectRoot: root });
    const result = await plugin.load.call(
      { addWatchFile: (file) => watched.push(file) },
      `${assetPath}?fingerprint`,
    );
    const expected = createHash("sha256")
      .update(Buffer.alloc(0))
      .digest("hex")
      .slice(0, 16);

    assert.equal(result, `export default ${JSON.stringify(expected)};`);
    assert.deepEqual(watched, [assetPath]);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("refreshes the public resolver after the prepared manifest changes", () => {
  const root = path.resolve("fixture-project");
  const plugin = createImageVersionPlugin({ projectRoot: root });
  const manifest = path.join(root, "src/assets/generated/public-assets.json");
  const resolver = path.join(
    root,
    "src/components/ui/media/resolvePublicImageUrl.ts",
  );
  const watched = [];
  plugin.configureServer({ watcher: { add: (file) => watched.push(file) } });
  assert.deepEqual(watched, [manifest]);
  const module = { id: resolver };
  const context = {
    environment: {
      moduleGraph: {
        getModulesByFile(file) {
          assert.equal(file, resolver);
          return new Set([module]);
        },
      },
    },
  };
  assert.deepEqual(
    plugin.hotUpdate.call(context, { file: manifest, modules: [] }),
    [module],
  );
  assert.equal(
    plugin.hotUpdate.call(context, {
      file: path.join(root, "other"),
      modules: [],
    }),
    undefined,
  );
});
