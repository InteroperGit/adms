// src/content/about.ts
import aboutCopy from "@site-data/site/content/about.json";
import aboutDataValues from "@site-data/site/data/company.json";
const aboutData = { ...aboutCopy, stats: aboutDataValues.stats };
import type { AboutContent } from "@/types";
import { parseContent } from "@/validation/parseContent";
import { aboutSchema } from "@/validation/about";

export const about: AboutContent = parseContent(
  aboutSchema,
  aboutData,
  "data/content/data/site/content/about.json",
);

