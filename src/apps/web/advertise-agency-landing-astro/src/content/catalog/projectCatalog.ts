import data from "@site-data/site/content/projects.json";
import { parseContent } from "@/validation/core/parseContent";
import { projectCatalogSchema } from "@/validation/catalog/projectCatalog";

/** Validated settings shared by the server-rendered and client catalog. */
export const projectCatalogSettings = parseContent(
  projectCatalogSchema,
  { pageSize: data.pageSize },
  "data/content/data/site/content/projects.json",
);

export const projectSection = data;
