import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { moduleURL } from "./importTypescript.mjs";
import { compileMdxFixture } from "./compileMdxFixture.mjs";

const { contentBlocksSchema, contentBlockSchema } = await import(
  await moduleURL("src/validation/articles/contentBlocks.ts")
);

const validPath = "tests/fixtures/content/articles/blocks/validBlocks.json";
const invalidPath = "tests/fixtures/content/articles/blocks/invalidBlocks.json";
const valid = JSON.parse(await readFile(validPath, "utf8"));
const invalid = JSON.parse(await readFile(invalidPath, "utf8"));
const paragraph = valid.find((block) => block.type === "paragraph");
const validImage = valid.find((block) => block.type === "image");
const validGallery = valid.find((block) => block.type === "image-gallery");
await assert.rejects(
  compileMdxFixture("A paragraph without status."),
  /publication status/,
);
contentBlocksSchema.parse(valid);
for (const block of invalid) {
  assert.equal(contentBlocksSchema.safeParse([block]).success, false);
}
for (const [blocks, path] of [
  [
    [paragraph, paragraph],
    [1, "id"],
  ],
  [
    [
      {
        type: "footnote",
        status: "published",
        text: "Missing",
        targetId: "missing",
      },
    ],
    [0, "targetId"],
  ],
  [[{ ...paragraph, legacy: true }], [0]],
]) {
  const result = contentBlocksSchema.safeParse(blocks);
  assert.equal(result.success, false);
  assert.ok(
    result.error.issues.some(
      (issue) => JSON.stringify(issue.path) === JSON.stringify(path),
    ),
  );
}
// Cross-block errors must be validated as streams rather than single records.
for (const blocks of [
  [paragraph, paragraph],
  [{ type: "footnote", text: "Missing", targetId: "missing" }],
  [{ type: "image-stack", images: validGallery.images }],
  [{ ...validImage, width: 0 }],
  [{ ...validImage, alt: " " }],
  [{ ...paragraph, legacy: true }],
  [{ ...paragraph, provenance: { source: "Fixture", approvedBy: "Editor" } }],
  [
    {
      type: "order-form",
      context: "project",
      category: "neon-signs",
      formId: "led-letters",
    },
  ],
]) {
  assert.equal(contentBlocksSchema.safeParse(blocks).success, false);
}
const mdxPaths = [
  ...["minimal", "project", "service"].map(
    (name) => `tests/fixtures/content/articles/mdx/${name}.mdx`,
  ),
  "data/templates/articles/projects/starter-project.mdx",
  "data/templates/articles/services/starter-service.mdx",
];
for (const path of mdxPaths) {
  const { content } = await compileMdxFixture(
    await readFile(path, "utf8"),
    path,
  );
  contentBlocksSchema.parse(content);
}
const catalogMdxPath = "tests/fixtures/content/articles/mdx/catalog-cards.mdx";
const catalogJson = JSON.parse(
  await readFile(
    "tests/fixtures/content/articles/mdx/catalogCards.json",
    "utf8",
  ),
);
const catalogMdx = await compileMdxFixture(
  await readFile(catalogMdxPath, "utf8"),
  catalogMdxPath,
);
assert.deepEqual(contentBlocksSchema.parse(catalogMdx.content), [catalogJson]);
const downloadMdxPath = "tests/fixtures/content/articles/mdx/download.mdx";
const downloadMdx = await compileMdxFixture(
  await readFile(downloadMdxPath, "utf8"),
  downloadMdxPath,
);
const downloadJson = JSON.parse(
  await readFile("tests/fixtures/content/articles/mdx/download.json", "utf8"),
);
assert.deepEqual(contentBlocksSchema.parse(downloadMdx.content), [
  downloadJson,
]);
const faqMdxPath = "tests/fixtures/content/articles/mdx/faq.mdx";
const faqMdx = await compileMdxFixture(
  await readFile(faqMdxPath, "utf8"),
  faqMdxPath,
);
const faqJson = JSON.parse(
  await readFile("tests/fixtures/content/articles/mdx/faq.json", "utf8"),
);
assert.deepEqual(contentBlocksSchema.parse(faqMdx.content), [faqJson]);
const linkMdxPath = "tests/fixtures/content/articles/mdx/link-card.mdx";
const linkMdx = await compileMdxFixture(
  await readFile(linkMdxPath, "utf8"),
  linkMdxPath,
);
const linkJson = JSON.parse(
  await readFile("tests/fixtures/content/articles/mdx/linkCard.json", "utf8"),
);
assert.deepEqual(contentBlocksSchema.parse(linkMdx.content), [linkJson]);
for (const href of [
  "https://example.com",
  "//example.com",
  "/\\evil",
  "javascript:alert(1)",
  "#",
]) {
  assert.equal(
    contentBlocksSchema.safeParse([{ ...linkJson, href }]).success,
    false,
  );
}
for (const href of ["/contacts/", "#order-form"]) {
  assert.equal(
    contentBlocksSchema.safeParse([{ ...linkJson, href, variant: "cta" }])
      .success,
    true,
  );
}
// Authored MDX cannot execute code or bypass block validation.
for (const body of [
  'import Evil from "evil";\n\nHello.',
  "{alert(1)}",
  "<script>alert(1)</script>",
  "<ImageBlock block={dangerous()} />",
  "## Empty heading",
  "3. A list starting at three",
  '<ImageStackBlock block=\'{"type":"image-stack","images":[]}\' />',
  '<ImageBlock block=\'{"type":"quote","text":"Wrong"}\' />',
]) {
  await assert.rejects(() =>
    compileMdxFixture(`---\ntitle: Test\n---\n\n${body}\n`),
  );
}
const types = new Set(
  [...valid, catalogJson, downloadJson, faqJson, linkJson].map(
    (block) => block.type,
  ),
);
const expected = new Set(
  contentBlockSchema.options.map((schema) => schema.shape.type.value),
);
assert.deepEqual(types, expected);
assert.ok(valid.every((block) => typeof block.id === "string"));
const invalidLists = invalid.filter(
  (block) => block.type === "ordered-list" || block.type === "unordered-list",
);
assert.deepEqual(
  invalidLists.map((block) => block.type),
  ["ordered-list", "unordered-list"],
);
assert.ok(
  invalidLists.every(
    (block) =>
      block.items.length === 0 ||
      block.items.some((item) => item.trim() === ""),
  ),
);
assert.ok(
  invalid.some(
    (block) => block.type === "table-of-contents" && block.title === " ",
  ),
);
assert.ok(
  invalid.some(
    (block) => block.type === "table-of-contents" && block.extra === true,
  ),
);

const table = valid.find((block) => block.type === "table");
assert.equal(table.rows[0].cells.length, table.columns.length);
const chart = valid.find((block) => block.type === "chart");
assert.ok(Number.isFinite(chart.series[0].points[0].value));

console.log("Content block fixtures passed.");
