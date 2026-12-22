// Collections validate metadata; the service loader validates compiled blocks.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { pathToFileURL } from "node:url";
import { serviceArticleMetadataSchema } from "./validation/articles/serviceArticles";
import { projectArticleMetadataSchema } from "./validation/catalog/projects";
import { aboutArticleMetadataSchema } from "./validation/articles/aboutArticle";
import { contentPaths } from "./content/loaders/contentPaths.mjs";
import { isolateLoaderRoot } from "./content/loaders/isolateLoaderRoot";

// E2E builds load only synthetic articles, never deployment content.
const serviceArticles = defineCollection({
  loader: isolateLoaderRoot(
    glob({
      pattern: "**/*.mdx",
      base: pathToFileURL(contentPaths.serviceArticles).href,
    }),
    contentPaths.serviceArticles,
  ),
  schema: serviceArticleMetadataSchema,
});

const projectArticles = defineCollection({
  loader: isolateLoaderRoot(
    glob({
      pattern: "**/*.mdx",
      base: pathToFileURL(contentPaths.projectArticles).href,
    }),
    contentPaths.projectArticles,
  ),
  schema: projectArticleMetadataSchema,
});

const pageArticles = defineCollection({
  loader: isolateLoaderRoot(
    glob({
      pattern: "**/*.mdx",
      base: pathToFileURL(contentPaths.pageArticles).href,
    }),
    contentPaths.pageArticles,
  ),
  schema: aboutArticleMetadataSchema,
});

export const collections = {
  serviceArticles,
  projectArticles,
  pageArticles,
};
