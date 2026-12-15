import data from "@site-data/site/settings/site.json";
import { parseContent } from "@/validation/core/parseContent";
import { siteSettingsSchema } from "@/validation/site/site";

export const siteSettings = parseContent(
  siteSettingsSchema,
  data,
  "data/content/data/site/settings/site.json",
);

export function getBreadcrumb(key: string) {
  if (!Object.hasOwn(siteSettings.breadcrumbs, key)) {
    throw new Error(
      `Missing breadcrumb "${key}" in data/content/data/site/settings/site.json`,
    );
  }
  return siteSettings.breadcrumbs[key];
}
