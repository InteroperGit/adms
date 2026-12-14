import data from "@site-data/site/content/sections/projects.json";
import { parseContent } from "@/validation/core/parseContent";
import { projectCatalogSchema } from "@/validation/catalog/projectCatalog";
import { text } from "@/validation/core/shared";
import { z } from "astro/zod";

/** Validated settings shared by the server-rendered and client catalog. */
export const projectCatalogSettings = parseContent(
  projectCatalogSchema,
  { pageSize: data.pageSize },
  "data/content/data/site/content/sections/projects.json",
);

export const projectSection = {
  ...data,
  action: z.object({ href: text, label: text }).strict().parse(data.action),
};
