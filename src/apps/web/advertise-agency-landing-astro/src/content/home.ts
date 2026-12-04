import home from "@site-data/site/settings/home.json";
import type { HomeMetadata } from "@/types/site";
import { parseContent } from "@/validation/parseContent";
import { homeSchema } from "@/validation/site";
export const homeSections: HomeMetadata = parseContent(
  homeSchema,
  home,
  "data/content/data/site/settings/home.json",
);
