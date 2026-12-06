// Collections validate metadata; the service loader validates compiled blocks.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { pathToFileURL } from "node:url";
import { serviceArticleMetadataSchema } from "./validation/articles/serviceArticles";
import { projectArticleMetadataSchema } from "./validation/catalog/projects";
import { contentPaths } from "./content/loaders/contentPaths.mjs";

// E2E builds load only synthetic articles, never deployment content.
const serviceArticles = defineCollection({
  loader: glob({
    pattern: "**/*.mdx",
    base: pathToFileURL(contentPaths.serviceArticles).href,
  }),
  schema: serviceArticleMetadataSchema,
});

const projectArticles = defineCollection({
  loader: glob({
    pattern: "**/*.mdx",
    base: pathToFileURL(contentPaths.projectArticles).href,
  }),
  schema: projectArticleMetadataSchema,
});

// Fixtures validate with the same compiler but have no production route.
const articleFixtures = defineCollection({
  loader: glob({
    pattern: "**/*.mdx",
    base: pathToFileURL(contentPaths.articleFixtures).href,
  }),
  schema: serviceArticleMetadataSchema,
});

export const collections = {
  serviceArticles,
  projectArticles,
  articleFixtures,
};
