// Resolve the editable About article against site data and publication rules.
import { getCollection, render } from "astro:content";
import { projects, projectRecords } from "@/content/features/catalog/projects";
import { services, visibleServices } from "@/content/features/catalog/services";
import { companyStats } from "@/content/site";
import { aboutArticleSchema } from "@/validation/articles/aboutArticle";
import { parseContent } from "@/validation/core/parseContent";
import { resolveAboutBlocks } from "./resolveAboutBlocks";

const source = "data/content/data/articles/pages/about.mdx";
const entries = await getCollection("pageArticles");
const entry = entries.find((item) => item.id === "about");

if (!entry) {
  throw new Error(`Missing About article: ${source}`);
}

const content = (await render(entry)).remarkPluginFrontmatter.content;
const article = parseContent(
  aboutArticleSchema,
  { ...entry.data, content },
  entry.filePath ?? source,
);
const projectCount = companyStats.find(({ label }) => label === "проектов");
const blocks = resolveAboutBlocks(article.content, {
  serviceIds: services.items.map(({ id }) => id),
  visibleServiceIds: visibleServices.map(({ id }) => id),
  projectIds: projectRecords.map(({ id }) => id),
  visibleProjectIds: projects.map(({ id }) => id),
  projectCount,
  source,
});

export const about = { ...article, content: blocks };
