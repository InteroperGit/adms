import settings from "@site-data/site/settings/site.json";
import { parseContent } from "../validation/parseContent";
import { siteSettingsSchema } from "../validation/site";

export const siteMode = parseContent(
  siteSettingsSchema.shape.mode,
  "mode" in settings ? settings.mode : undefined,
  "data/content/data/site/settings/site.json:mode",
);

