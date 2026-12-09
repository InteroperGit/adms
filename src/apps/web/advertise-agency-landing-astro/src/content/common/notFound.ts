import data from "@site-data/site/content/pages/notFound.json";
import { parseContent } from "@/validation/core/parseContent";
import { notFoundSchema } from "@/validation/site/notFound";

export const notFound = parseContent(
  notFoundSchema,
  data,
  "data/content/data/site/content/pages/notFound.json",
);
