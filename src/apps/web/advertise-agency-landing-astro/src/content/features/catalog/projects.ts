import data from "@site-data/site/data/projects.json";
import { getCollection } from "astro:content";
import { render } from "astro:content";
import { createProjectSchemas } from "@/validation/catalog/projects";
import { projectCategories } from "./projectCategories";
import { siteMode } from "@/content/settings/siteMode";
import { parseContent } from "@/validation/core/parseContent";
import { resolveAuthoredArticle } from "@/content/loaders/authoredArticle";
import {
  getAvailableProjectCategories,
  getVisibleProjects,
} from "@/validation/policies/projectPublication";

const projectSchemas = createProjectSchemas(
  projectCategories.map(({ slug }) => slug),
);

const records = parseContent(
  projectSchemas.projectRecordsSchema,
  data,
  "data/content/data/site/data/projects.json",
);
const entries = await getCollection("projectArticles");
const articleById = new Map(entries.map((entry) => [entry.id, entry]));
// Resolve authored articles; errors never silently select a JSON fallback.
const resolved = await Promise.all(
  records.map(async (record) => {
    const { article, ...metadata } = record;
    const articleMetadata = {
      title: metadata.title,
      description: metadata.description,
      status: metadata.status,
    };
    const content = await resolveAuthoredArticle({
      ownerId: record.id,
      source: article,
      entries: articleById,
      loadJson: async () => {
        if (article.format !== "json") {
          throw new Error(`Missing/mismatched project article: ${record.id}`);
        }
        return article.content;
      },
      isMatchingEntry: (entry) => entry.data.projectId === record.id,
      mismatchMessage: (id) => `Missing/mismatched project article: ${id}`,
      missingMessage: (id) => `Missing/mismatched project article: ${id}`,
      loadMdxContent: async (entry) =>
        (await render(entry)).remarkPluginFrontmatter.content,
      parseMdx: async (_entry, content) => content,
    });
    return {
      ...metadata,
      article: { ...articleMetadata, content },
    };
  }),
);
export const projectRecords = parseContent(
  projectSchemas.projectsSchema,
  resolved,
  "data/content/data/site/data/projects.json",
);
export const projects = getVisibleProjects(projectRecords, siteMode);
export const availableProjectCategories = getAvailableProjectCategories(
  projects,
  projectCategories,
);
