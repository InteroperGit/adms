import assert from "node:assert/strict";
import { test } from "node:test";
import { compileMdxFixture } from "./compileMdxFixture.mjs";
import { formatMdxBlocks } from "./formatMdxBlocks.mjs";

test("formats block JSON without changing compiled values", async () => {
  const block = {
    type: "paragraph",
    status: "published",
    paragraphs: [
      "A & B 'quote' Привет \"yes\"",
      "",
      [{ type: "strong", text: "Nested" }],
    ],
  };
  const json = JSON.stringify(block)
    .replaceAll("&", "&amp;")
    .replaceAll("'", "&#39;");
  const source =
    "---\ntitle: Fixture\n---\n\n<ParagraphBlock block='" + json + "' />\n";
  const formatted = await formatMdxBlocks(source);
  assert.match(formatted, /\n\s*"paragraphs": \[/);
  assert.deepEqual(
    await compileMdxFixture(formatted),
    await compileMdxFixture(source),
  );
  assert.equal(await formatMdxBlocks(formatted), formatted);
});

test("leaves code fences and non-block components alone", async () => {
  const fence = String.fromCharCode(96).repeat(3);
  const source =
    fence +
    "mdx\n<HeadingBlock block='not JSON' />\n" +
    fence +
    "\n\n<Custom block='not JSON' />\n";
  const formatted = await formatMdxBlocks(source);
  assert.match(formatted, /block=["']not JSON["']/);
  assert.equal(await formatMdxBlocks(formatted), formatted);
});

test("reports malformed block JSON with the file path", async () => {
  await assert.rejects(
    formatMdxBlocks("<HeadingBlock block='{invalid}' />\n", "bad.mdx"),
    /bad\.mdx:/,
  );
});
