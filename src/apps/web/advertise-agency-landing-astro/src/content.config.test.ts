// Collection registration keeps metadata validation and E2E fixtures isolated.
// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import { pathToFileURL } from "node:url";
import { getContentPaths } from "@/content/loaders/contentPaths.mjs";

vi.mock("astro:content", () => ({
  defineCollection: (options: unknown) => options,
}));

vi.mock("astro/loaders", () => ({
  glob: (options: Record<string, unknown>) => ({
    kind: "glob",
    ...options,
  }),
}));

beforeEach(() => {
  vi.resetModules();
  vi.unstubAllEnvs();
});

function option(collection: unknown, key: string): unknown {
  if (
    typeof collection !== "object" ||
    collection === null ||
    !(key in collection)
  ) {
    throw new Error(`Collection is missing ${key}`);
  }

  return Reflect.get(collection, key);
}

it("registers article collections with their metadata schemas", async () => {
  const { collections } = await import("@/content.config");
  const { projectArticleMetadataSchema } =
    await import("@/validation/catalog/projects");
  const { serviceArticleMetadataSchema } =
    await import("@/validation/articles/serviceArticles");
  const names = Object.keys(collections);

  expect(names).toHaveLength(3);
  expect(names).toEqual(
    expect.arrayContaining([
      "serviceArticles",
      "projectArticles",
      "pageArticles",
    ]),
  );
  expect(option(collections.serviceArticles, "schema")).toBe(
    serviceArticleMetadataSchema,
  );
  expect(option(collections.projectArticles, "schema")).toBe(
    projectArticleMetadataSchema,
  );
  expect(
    serviceArticleMetadataSchema.safeParse({
      title: "Service",
      description: "Description",
      status: "draft",
    }).success,
  ).toBe(true);
  expect(
    serviceArticleMetadataSchema.safeParse({
      title: "Service",
      description: "Description",
      status: "invalid",
    }).success,
  ).toBe(false);
  expect(
    projectArticleMetadataSchema.safeParse({
      projectId: "synthetic-project-42",
    }).success,
  ).toBe(true);
  expect(
    projectArticleMetadataSchema.safeParse({ projectId: -1 }).success,
  ).toBe(false);
  expect(
    serviceArticleMetadataSchema.safeParse({
      title: "Fixture",
      description: "Description",
      status: "published",
    }).success,
  ).toBe(true);
  expect(option(collections.serviceArticles, "loader")).toMatchObject({
    kind: "glob",
    pattern: "**/*.mdx",
    base: pathToFileURL(getContentPaths().serviceArticles).href,
  });
  expect(option(collections.projectArticles, "loader")).toMatchObject({
    kind: "glob",
    pattern: "**/*.mdx",
    base: pathToFileURL(getContentPaths().projectArticles).href,
  });
});

it("uses the E2E content root for synthetic fixture articles", async () => {
  vi.stubEnv("ARTICLE_CONTENT_ROOT", undefined);
  vi.stubEnv("E2E_CONTENT_ROOT", "@/output/e2e/content");

  const { collections } = await import("@/content.config");

  expect(option(collections.serviceArticles, "loader")).toMatchObject({
    base: pathToFileURL(getContentPaths().serviceArticles).href,
  });
  expect(option(collections.projectArticles, "loader")).toMatchObject({
    base: pathToFileURL(getContentPaths().projectArticles).href,
  });
});
