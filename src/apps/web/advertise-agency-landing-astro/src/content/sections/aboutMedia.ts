import data from "@site-data/site/data/aboutMedia.json";
import settings from "@site-data/site/settings/about.json";
import {
  aboutMediaSchema,
  aboutSettingsSchema,
} from "@/validation/sections/aboutMedia";
import { parseContent } from "@/validation/core/parseContent";
const source = "data/content/data/site";
const media = parseContent(
  aboutMediaSchema,
  data,
  `${source}/data/aboutMedia.json`,
);
const options = parseContent(
  aboutSettingsSchema,
  settings,
  `${source}/settings/about.json`,
).options;
export const aboutMedia = media;
export const aboutCarouselOptions = options;
