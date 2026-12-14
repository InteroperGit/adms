import aboutCopy from "@site-data/site/content/sections/about.json";
import aboutDataValues from "@site-data/site/data/company.json";
import mediaData from "@site-data/site/data/aboutMedia.json";
import type { AboutContent } from "@/types/sections/about";
import { parseContent } from "@/validation/core/parseContent";
import { aboutSchema } from "@/validation/sections/about";
import { aboutMediaSchema } from "@/validation/sections/aboutMedia";

export { aboutCarouselOptions } from "@/content/settings/about";

const aboutData = { ...aboutCopy, stats: aboutDataValues.stats };
const source = "data/content/data/site";

export const about: AboutContent = parseContent(
  aboutSchema,
  aboutData,
  "data/content/data/site/content/sections/about.json",
);

export const aboutMedia = parseContent(
  aboutMediaSchema,
  mediaData,
  `${source}/data/aboutMedia.json`,
);
