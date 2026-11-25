import data from "@site-data/site/content/projectCatalog.json";
import { parseContent } from "@/validation/parseContent";
import { projectCatalogSchema } from "@/validation/projectCatalog";

/** Validated settings shared by the server-rendered and client catalog. */
export const projectCatalogSettings = parseContent(
  projectCatalogSchema,
  data,
  "data/content/data/site/content/projectCatalog.json",
);
