import aboutCopy from "@site-data/site/content/sections/about.json";
import aboutDataValues from "@site-data/site/data/company.json";
const aboutData = { ...aboutCopy, stats: aboutDataValues.stats };
import type { AboutContent } from "@/types/sections/about";
import { parseContent } from "@/validation/core/parseContent";
import { aboutSchema } from "@/validation/sections/about";

export const about: AboutContent = parseContent(
  aboutSchema,
  aboutData,
  "data/content/data/site/content/sections/about.json",
);
