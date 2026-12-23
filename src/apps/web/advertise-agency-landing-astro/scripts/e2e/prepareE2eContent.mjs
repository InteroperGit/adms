// Prepare isolated content for the Playwright preview.
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { parseFrontmatter } from "@astrojs/markdown-remark";
import {
  fixtureOutputPath,
  fixtureSourcePath,
} from "../content/testFixtureContentPath.mjs";
import { validateContentManifest } from "../content/validateTemplateManifest.mjs";
import {
  getContentPaths,
  resolveContentPath,
} from "../../src/content/loaders/contentPaths.mjs";

const root = resolve(
  process.env.E2E_CONTENT_ROOT ?? "output/playwright/content",
);
const sourcePaths = getContentPaths({
  ...process.env,
  E2E_CONTENT_ROOT: undefined,
});
const fixturePaths = getContentPaths(
  { ...process.env, E2E_CONTENT_ROOT: root },
  { contentRoot: root },
);
const templates = JSON.parse(
  await readFile("data/templates/manifest.json", "utf8"),
);
const overrides = JSON.parse(
  await readFile("tests/fixtures/content/e2e/e2eOverrides.json", "utf8"),
);
for (const entry of validateContentManifest(templates)) {
  const path = fixtureOutputPath(entry);
  if (entry.kind === "mdx") {
    const target = resolveContentPath(path, fixturePaths);
    await mkdir(dirname(target), { recursive: true });
    await cp(
      resolve(sourcePaths.catalogFixtureRoot, fixtureSourcePath(entry)),
      target,
    );
    continue;
  }
  let value = JSON.parse(
    await readFile(
      resolve(sourcePaths.catalogFixtureRoot, fixtureSourcePath(entry)),
      "utf8",
    ),
  );
  if (path === "site/settings/integrations.json") {
    value.orderFormSubmission.enabled = true;
    if (process.env.E2E_DEVELOPMENT_MODE === "1") {
      value.yandexMap.enabled = true;
      value.yandexReviews.enabled = true;
    }
  }
  if (path === "site/settings/site.json") {
    // Keep the fixture small while exercising multiple sitemap project pages.
    value.sitemap.itemsPerGroup = 1;
  }
  if (path === "site/data/services.json") {
    const itemOverride = overrides.services.item;
    const publishedServiceIds = overrides.services.publishedIds ?? [
      itemOverride.id,
    ];
    for (const id of publishedServiceIds) {
      const service = value.items.find((item) => item.id === id);
      if (!service) {
        throw new Error(`E2E service not found: ${id}`);
      }
      service.status = itemOverride.status;
      service.article = {
        format: "json",
        entry: service.id,
        reason: "Synthetic E2E publication fixture",
      };
    }
  }
  if (path === "site/data/projects.json") {
    const publishedIds = new Set(overrides.projects.publishedIds);
    for (const id of publishedIds) {
      const project = value.find((item) => item.id === id);
      if (!project) {
        throw new Error(`E2E project not found: ${id}`);
      }
      project.status = "published";
      for (const block of project.article.content) {
        block.status = "published";
        if (block.type !== "image-gallery") {
          continue;
        }
        if (
          id === overrides.projects.nestedDraftId &&
          block.images.length > 0
        ) {
          block.status = "draft";
        }
      }
    }
    const project = value.find((item) => item.id === "synthetic-project-1");
    project.article.content.push(
      ...overrides.projectBlocks.map((block) => ({
        ...block,
        status: "published",
      })),
    );
    const draft = value.find((item) => item.id === "synthetic-project-4");
    draft.article.content.push({
      type: "order-form",
      status: "draft",
      context: "project",
      formId: "general-inquiry",
    });
  }
  if (path === "site/data/productionAndGuarantees.json") {
    // Publish just two synthetic panels for browser interaction checks.
    value.copyApproved = true;
    value.approvalSource = "Synthetic E2E fixture";
    value.productionOperations[0].approval = "approved";
    value.warrantyTerms[0].approval = "approved";
    value.warrantyTerms[0].sourceType = "agency-workmanship";
  }
  if (path === "site/content/sections/pricing.json") {
    value.copyApproved = true;
    value.approvalSource = "Synthetic E2E fixture";
  }
  if (path === "site/data/pricing.json") {
    const example = value[0];
    example.price.context = "current";
    example.price.asOf = "2026-01-01";
    example.approval = {
      specifications: true,
      copy: true,
      price: true,
      reference: "Synthetic E2E fixture",
      verifiedAt: "2026-01-01",
    };
    example.image.approved = true;
    example.image.src = "/src/assets/introduction/storefront-sign.webp";
    value.push(
      ...Array.from({ length: 4 }, (_, index) => ({
        ...structuredClone(example),
        id: `sample-${index + 2}`,
        title: `${example.title} ${index + 2}`,
        description: `${example.description} ${"Additional scope. ".repeat(
          index + 1,
        )}`,
        includedWork: [
          ...example.includedWork,
          ...Array.from(
            { length: index + 1 },
            (_, item) => `Additional work ${item + 1}`,
          ),
        ],
      })),
    );
  }
  if (path === "site/data/businessSolutions.json") {
    const fixture = overrides.businessSolutions;
    const item = value[0];
    value = Array.from({ length: fixture.solutionCount }, (_, index) => {
      const solution = structuredClone(item);
      solution.id = `e2e-solution-${index + 1}`;
      solution.title = `Synthetic solution ${index + 1}`;
      solution.summary = [`Synthetic summary ${index + 1}`];
      solution.customerTask = [`Synthetic customer task ${index + 1}`];
      solution.solution = [`Synthetic response ${index + 1}`];
      solution.example.title = `Synthetic example ${index + 1}`;
      solution.example.text = [`Synthetic example details ${index + 1}`];
      if (index === fixture.solutionCount - 1) {
        solution.summary = ["Synthetic extended summary. ".repeat(3)];
        solution.customerTask = [
          "Synthetic extended customer task. ".repeat(2),
        ];
        solution.solution = ["Synthetic extended solution. ".repeat(2)];
        solution.example.text = [
          "Synthetic extended example details. ".repeat(2),
        ];
      }
      solution.carousel.options.enabled = true;
      solution.carousel.options.manualNavigation = true;
      solution.carousel.options.arrows = true;
      solution.carousel.itemLabel = "Synthetic solution image";
      solution.carousel.mediaSource = "Synthetic E2E fixture";
      solution.carousel.mediaRights = "Test-only image rights";
      solution.carousel.items = Array.from(
        { length: fixture.imageCount },
        (_, imageIndex) => ({
          ...structuredClone(item.carousel.items[0]),
          id: imageIndex + 1,
          enabled: true,
          image: fixture.image,
          imageAlt: `Synthetic solution image ${imageIndex + 1}`,
          imageWidth: fixture.imageWidth,
          imageHeight: fixture.imageHeight,
        }),
      );
      return solution;
    });
  }
  const target = resolveContentPath(path, fixturePaths);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, JSON.stringify(value, null, 2));
}

await cp(
  resolve(sourcePaths.catalogFixtureRoot, "site/articles/services"),
  fixturePaths.serviceArticles,
  { recursive: true },
);
await cp(
  resolve(sourcePaths.catalogFixtureRoot, "site/articles/pages"),
  fixturePaths.pageArticles,
  { recursive: true },
);

// Override only the isolated E2E article, leaving fixture sources unchanged.
const serviceOverride = overrides.services.item;
const publishedServiceIds = overrides.services.publishedIds ?? [
  serviceOverride.id,
];
for (const id of publishedServiceIds) {
  const fixtureArticle = await readFile(
    resolve(fixturePaths.serviceArticles, `${id}.mdx`),
    "utf8",
  );
  const { frontmatter } = parseFrontmatter(fixtureArticle);
  const article = {
    ...frontmatter,
    ...serviceOverride.article,
    status: serviceOverride.article.status,
  };
  if (id !== serviceOverride.id && Array.isArray(article.content)) {
    article.content = article.content.map((block) =>
      block.type === "order-form"
        ? { ...block, formId: "general-inquiry", category: id }
        : block,
    );
  }
  await writeFile(
    resolve(fixturePaths.serviceArticles, `${id}.json`),
    JSON.stringify(article, null, 2),
  );
}
