import company from "@site-data/site/data/company.json";
import { siteSettings } from "@/content/settings/site";
import { navigation } from "@/content/settings/navigation";
import { integrations } from "@/content/settings/integrations";
import type { SiteConfig } from "@/types/site/site";
import { parseContent } from "@/validation/core/parseContent";
import { companyDataSchema, siteConfigSchema } from "@/validation/site/site";
import { siteMode } from "./settings/siteMode";

const source = "data/content/data/site";
const validatedSite = parseContent(
  siteConfigSchema,
  {
    settings: siteSettings,
    company: parseContent(
      companyDataSchema,
      company,
      `${source}/data/company.json`,
    ),
    navigation,
    integrations,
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

export const companyStats = companyDataSchema.parse(company).stats;
