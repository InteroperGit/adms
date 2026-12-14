import data from "@site-data/site/settings/about.json";
import { parseContent } from "@/validation/core/parseContent";
import { aboutSettingsSchema } from "@/validation/sections/aboutMedia";

export const aboutCarouselOptions = parseContent(
  aboutSettingsSchema,
  data,
  "data/content/data/site/settings/about.json",
).options;
