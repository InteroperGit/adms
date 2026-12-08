import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  collectUrls,
  expectedType,
  filesIn,
  inspect,
  urlsIn,
} from "./verifyExternalAssets.mjs";

test("extracts URLs and expected media types", () => {
  assert.deepEqual(urlsIn('src="https://example.test/a.png"'), [
    "https://example.test/a.png",
  ]);
  assert.equal(expectedType("https://example.test/a.png"), "image/");
  assert.equal(
    expectedType("https://commons.wikimedia.org/wiki/File:Example.jpg"),
    "text/html",
  );
  assert.equal(expectedType("https://upload.wikimedia.org/a.jpg"), "image/");
});

test("checks responses through a local HTTP server", async () => {
  const server = createServer((request, response) => {
    response.writeHead(request.url === "/missing.png" ? 404 : 200, {
      "content-type": request.url === "/wrong.png" ? "text/html" : "image/png",
    });
    response.end();
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    assert.equal((await inspect(`${base}/ok.png`)).ok, true);
    assert.equal((await inspect(`${base}/wrong.png`)).ok, false);
    assert.equal((await inspect(`${base}/missing.png`)).ok, false);
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
  }
});

test("skips binary files", async () => {
  const directory = await mkdtemp(join(tmpdir(), "verify-assets-"));
  try {
    await writeFile(join(directory, "page.html"), "https://example.test");
    await writeFile(join(directory, "image.webp"), "https://ignored.test/a");
    assert.deepEqual(await filesIn(directory), [join(directory, "page.html")]);
    const { urls } = await collectUrls([], directory);
    assert.deepEqual([...urls], ["https://example.test"]);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("accepts a matching response and rejects status or MIME failures", async () => {
  const response = (status, contentType) =>
    Promise.resolve({
      ok: status < 400,
      status,
      url: "https://example.test/a.png",
      headers: new Headers({ "content-type": contentType }),
    });
  const fetchMock = () => response(200, "image/png");
  assert.equal(
    (await inspect("https://example.test/a.png", fetchMock)).ok,
    true,
  );
  assert.equal(
    (
      await inspect("https://example.test/a.png", () =>
        response(200, "text/html"),
      )
    ).ok,
    false,
  );
  assert.equal(
    (
      await inspect("https://example.test/a.png", () =>
        response(404, "image/png"),
      )
    ).ok,
    false,
  );
});
