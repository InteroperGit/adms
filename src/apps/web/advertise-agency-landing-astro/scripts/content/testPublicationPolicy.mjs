// Exercise production policy and owner schemas through both JSON and MDX.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { moduleURL as loadModuleURL } from "./importTypescript.mjs";
import { compileMdxFixture } from "./compileMdxFixture.mjs";
const fixtureRoot = "tests/fixtures/content";
const moduleURL = (path) => loadModuleURL(path, fixtureRoot);

const policy = await import(
  await moduleURL("src/validation/policies/blockPublication.ts")
);
const { contentBlocksSchema } = await import(
  await moduleURL("src/validation/articles/contentBlocks.ts")
);
const projects = await import(
  await moduleURL("src/validation/catalog/projects.ts")
);
const { projectCategories } = await import(
  await moduleURL("src/content/features/catalog/projectCategories.ts")
);
const projectSchemas = projects.createProjectSchemas(
  projectCategories.map(({ slug }) => slug),
);
const projectPolicy = await import(
  await moduleURL("src/validation/policies/projectPublication.ts")
);
const services = await import(
  await moduleURL("src/validation/catalog/services.ts")
);
const servicePolicy = await import(
  await moduleURL("src/validation/policies/servicePublication.ts")
);
const { getArticleFormRegistration } = await import(
  await moduleURL("src/validation/forms/articleContext.ts")
);
const base = JSON.parse(
  await readFile(
    "tests/fixtures/content/articles/blocks/validBlocks.json",
    "utf8",
  ),
);
const approved = base.map((block) => ({ ...block, status: "published" }));
const records = JSON.parse(
  await readFile(`${fixtureRoot}/site/data/projects.json`, "utf8"),
);
const { article: _source, ...metadata } = records[0];
const project = {
  ...metadata,
  status: "published",
  article: {
    title: metadata.title,
    description: metadata.description,
    status: "published",
    content: approved,
  },
};
projectSchemas.projectSchema.parse(project);
assert.equal(projectPolicy.isProjectPublished(project), true);

const components = {
  paragraph: "ParagraphBlock",
  "table-of-contents": "TableOfContentsBlock",
  image: "ImageBlock",
  "image-gallery": "ImageGalleryBlock",
  footnote: "FootnoteBlock",
  "order-form": "OrderFormBlock",
};
async function check(blocks, valid, status = "published") {
  const value = {
    ...project,
    status,
    article: { ...project.article, status, content: blocks },
  };
  assert.equal(projectSchemas.projectSchema.safeParse(value).success, valid);
  // Literal attributes use the same production normalization as authored MDX.
  const source = blocks
    .map((block) => {
      const json = JSON.stringify(block).replaceAll("'", "&#39;");
      return `<${components[block.type]} block='${json}' />`;
    })
    .join("\n\n");
  const result = await compileMdxFixture(
    `---\nprojectId: synthetic-project-1\n---\n\n${source}`,
  );
  assert.equal(
    projectSchemas.projectSchema.safeParse({
      ...value,
      article: { ...value.article, content: result.content },
    }).success,
    valid,
  );
}

const paragraph = approved[0];
const tableOfContents = approved.find(
  (block) => block.type === "table-of-contents",
);
const image = approved.find((block) => block.type === "image");
const gallery = approved.find((block) => block.type === "image-gallery");
await check([paragraph], true);
await check([tableOfContents], true);
await check([{ ...tableOfContents, status: "draft" }], true);
await check([{ ...paragraph, status: undefined }], false);
await check([image], true);
await check([{ ...image, status: "draft" }], true, "draft");
await check(
  [{ ...gallery, images: [{ ...gallery.images[0], status: "draft" }] }],
  false,
);
await check([{ ...paragraph, status: "draft" }], true, "draft");
assert.equal(contentBlocksSchema.safeParse([paragraph]).success, true);
const mixed = [
  { ...paragraph, status: "draft", id: "private" },
  {
    type: "footnote",
    status: "published",
    id: "private-note",
    text: "Private note",
    targetId: "private",
  },
  {
    type: "footnote",
    status: "published",
    text: "Chained private note",
    targetId: "private-note",
  },
  {
    ...gallery,
    status: "published",
    images: [gallery.images[0], gallery.images[0]],
  },
];
assert.equal(policy.getVisibleBlocks(mixed).length, 1);
assert.equal(policy.getVisibleBlocks(mixed)[0].images.length, 2);
assert.equal(policy.getVisibleBlocks(mixed, "development").length, 4);
assert.equal(policy.getVisibleBlocks(mixed).length > 0, true);
assert.equal(
  projectPolicy.isProjectPublished({
    ...project,
    article: { ...project.article, content: mixed },
  }),
  true,
);
assert.deepEqual(
  projectPolicy.getVisibleProjects([{ ...project, status: "draft" }, project]),
  [project],
);
assert.deepEqual(
  projectPolicy.getPublishedProjectPaths([
    project,
    {
      ...project,
      id: "synthetic-project-2",
      article: { ...project.article, content: mixed },
    },
  ]),
  ["/projects/synthetic-project-1/", "/projects/synthetic-project-2/"],
);

const catalogContent = JSON.parse(
  await readFile(`${fixtureRoot}/site/content/sections/services.json`, "utf8"),
);
const catalogData = JSON.parse(
  await readFile(`${fixtureRoot}/site/data/services.json`, "utf8"),
);
const catalog = { ...catalogContent, ...catalogData };
const paths = catalog.items.map((item) => item.href);
const service = {
  ...catalog.items[0],
  status: "published",
  article: {
    title: "Fixture",
    description: "Fixture",
    status: "published",
    content: [paragraph, image],
  },
};
const serviceCatalog = {
  ...catalog,
  cards: catalog.cards.filter((card) => card.id === service.id),
  items: [service],
};
services.createServicesSchema(paths).parse(serviceCatalog);
assert.deepEqual(
  servicePolicy.getPublishedServicePaths(serviceCatalog, "production"),
  [service.href],
);
service.article.content[0] = { ...paragraph, status: "draft" };
assert.deepEqual(
  servicePolicy.getPublishedServicePaths(serviceCatalog, "production"),
  [service.href],
);
service.article.content[0] = { ...paragraph, status: "draft" };
assert.equal(
  services.createServicesSchema(paths).safeParse(serviceCatalog).success,
  true,
);
const form = {
  type: "order-form",
  context: "project",
  category: "led-letters",
  formId: "led-letters",
  status: "draft",
};
assert.equal(
  getArticleFormRegistration(form, {
    kind: "project",
    projectId: "synthetic-project-1",
    category: "led-letters",
    published: true,
  })?.formId,
  "led-letters",
);
console.log("Production publication policy: JSON/MDX/owners/media pass.");
