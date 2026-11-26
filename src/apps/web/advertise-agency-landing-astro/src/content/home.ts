import home from "@site-data/site/content/home.json";
import type { HomeContent } from "@/types/site";
import { parseContent } from "@/validation/parseContent";
import { homeSchema } from "@/validation/site";

export const homeContent: HomeContent = parseContent(
  homeSchema,
  home,
  "data/content/data/site/content/home.json",
);

