import settings from "@site-data/site/settings/site.json";
import { parseContent } from "../validation/parseContent";
import { siteSchema } from "../validation/site";

// Read independently of the composed site, which depends on services.
export const siteMode = parseContent(
  siteSchema.shape.mode,
  "mode" in settings ? settings.mode : undefined,
  "data/content/data/site/settings/site.json:mode",
);
