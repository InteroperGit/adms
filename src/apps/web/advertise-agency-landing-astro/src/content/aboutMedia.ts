import data from "@site-data/site/data/aboutMedia.json";
import settings from "@site-data/site/settings/about.json";
import { aboutMediaSchema, aboutSettingsSchema } from "@/validation/aboutMedia";
import { parseContent } from "@/validation/parseContent";
import { isVisibleMedia } from "@/validation/policies/blockPublication";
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
export const visibleAboutMedia = media.filter(isVisibleMedia);

