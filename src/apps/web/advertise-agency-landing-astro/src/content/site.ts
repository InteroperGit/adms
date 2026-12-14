import siteSettings from "@site-data/site/settings/site.json";
import company from "@site-data/site/data/company.json";
import navigation from "@site-data/site/settings/navigation.json";
import integrations from "@site-data/site/settings/integrations.json";
import type { SiteConfig } from "@/types/site/site";
import { parseContent } from "@/validation/core/parseContent";
import {
  companyDataSchema,
  integrationsSchema,
  navigationSchema,
  siteConfigSchema,
  siteSettingsSchema,
} from "@/validation/site/site";
import { siteMode } from "./settings/siteMode";

const source = "data/content/data/site";
const validatedSite = parseContent(
  siteConfigSchema,
  {
    settings: parseContent(
      siteSettingsSchema,
      siteSettings,
      `${source}/settings/site.json`,
    ),
    company: parseContent(
      companyDataSchema,
      company,
      `${source}/data/company.json`,
    ),
    navigation: parseContent(
      navigationSchema,
      navigation,
      `${source}/settings/navigation.json`,
    ),
    integrations: parseContent(
      integrationsSchema,
      integrations,
      `${source}/settings/integrations.json`,
    ),
  },
  "data/content/data/site",
);

export const site: SiteConfig = {
  ...validatedSite,
  mode: siteMode,
  integrations: {
    ...validatedSite.integrations,
    yandexMap: {
      ...validatedSite.integrations.yandexMap,
      enabled:
        siteMode === "production" &&
        validatedSite.integrations.yandexMap.enabled,
    },
    yandexReviews: {
      ...validatedSite.integrations.yandexReviews,
      enabled:
        siteMode === "production" &&
        validatedSite.integrations.yandexReviews.enabled,
    },
  },
};
