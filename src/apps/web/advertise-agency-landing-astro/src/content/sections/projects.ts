import data from "@site-data/site/content/sections/projects.json";
import { parseContent } from "@/validation/core/parseContent";
import {
  projectCatalogPageSchema,
  projectCatalogSchema,
} from "@/validation/catalog/projectCatalog";
import { text } from "@/validation/core/shared";
import { z } from "astro/zod";

/** Validated settings shared by the server-rendered and client catalog. */
export const projectCatalogSettings = parseContent(
  projectCatalogSchema,
  { pageSize: data.pageSize },
  "data/content/data/site/content/sections/projects.json",
);

/** Editorial copy shared across the project catalog page. */
export const projectCatalogPage = parseContent(
  projectCatalogPageSchema,
  {
    title: data.catalogTitle,
    subtitle: data.catalogSubtitle,
    description: data.catalogDescription,
    homeLabel: data.catalogHomeLabel,
    labels: data.catalogLabels,
  },
  "data/content/data/site/content/sections/projects.json",
);

export const projectSection = {
  ...data,
  featuredProjectLimit: parseContent(
    z.number().int().positive().default(3),
    "featuredProjectLimit" in data ? data.featuredProjectLimit : undefined,
    "data/content/data/site/content/sections/projects.json#featuredProjectLimit",
  ),
  action: z.object({ href: text, label: text }).strict().parse(data.action),
};
