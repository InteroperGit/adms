import home from "@site-data/site/settings/home.json";
import type { HomeContent } from "@/types/site/home";
import { parseContent } from "@/validation/core/parseContent";
import { homeSchema } from "@/validation/site/site";
export const homeSections: HomeContent = parseContent(
  homeSchema,
  home,
  "data/content/data/site/settings/home.json",
);
