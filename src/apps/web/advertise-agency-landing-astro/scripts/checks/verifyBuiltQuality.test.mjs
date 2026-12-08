import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const checker = fileURLToPath(
  new URL("./verifyBuiltQuality.mjs", import.meta.url),
);
const origin = "https://example.test";
const page = (canonical) => `<!doctype html><html lang="en"><head>
  <title>Test</title><meta name="description" content="Test">
  <link rel="canonical" href="${canonical}">
  </head><body><header></header><main><h1>Test</h1></main>
  <footer></footer></body></html>`;

test("checks canonical routes including Astro's static 404", (context) => {
  const root = mkdtempSync(join(tmpdir(), "quality-check-"));
  context.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "about"));
  writeFileSync(join(root, "sitemap.xml"), `<loc>${origin}/</loc>`);
  writeFileSync(join(root, "404.html"), page(`${origin}/404/`));
  writeFileSync(join(root, "about", "index.html"), page(`${origin}/about/`));
  execFileSync(process.execPath, [checker, root, origin]);

  writeFileSync(join(root, "404.html"), page(`${origin}/404.html`));
  const result = spawnSync(process.execPath, [checker, root, origin], {
    encoding: "utf8",
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /404\.html: canonical does not match/);
});

test("reports resource, structure, image and link failures", (context) => {
  const root = mkdtempSync(join(tmpdir(), "quality-check-"));
  context.after(() => rmSync(root, { recursive: true, force: true }));
  writeFileSync(join(root, "sitemap.xml"), "<urlset></urlset>");
  writeFileSync(
    join(root, "index.html"),
    `<!doctype html><html lang="en"><head>
      <title>Test</title><meta name="description" content="Test">
    </head><body><header></header><main><h1>Test</h1><h3>Jump</h3>
      <a href="#missing">Missing</a><a href="javascript:alert(1)">Bad</a>
      <img src="/missing.png" width="0" height="2">
    </main><footer></footer></body></html>`,
  );
  const result = spawnSync(process.execPath, [checker, root], {
    encoding: "utf8",
  });
  assert.equal(result.status, 1);
  for (const message of [
    "broken fragment #missing",
    "missing local resource /missing.png",
    "heading level jumps from h1",
    "image is missing alt",
    "image is missing intrinsic dimensions",
    "non-brand image is missing loading policy",
    "unsafe link scheme found",
  ]) {
    assert.ok(result.stderr.includes(message), message);
  }
});
