import seo from "@site-data/site/content/seo.json";
import siteSettings from "@site-data/site/settings/site.json";
import company from "@site-data/site/data/company.json";
import navigation from "@site-data/site/content/navigation.json";
import integrations from "@site-data/site/settings/integrations.json";
import businessSolutions from "@site-data/site/data/businessSolutions.json";
import footer from "@site-data/site/content/footer.json";
import type { SiteConfig } from "@/types/site";
import { parseContent } from "@/validation/parseContent";
import {
  companyDataSchema,
  footerSchema,
  integrationsSchema,
  navigationSchema,
  siteConfigSchema,
  siteSettingsSchema,
  seoSchema,
  businessSolutionsSchema,
} from "@/validation/site";
import { visibleServices } from "./services";
import { siteMode } from "./siteMode";

const source = "data/content/data/site";
const validatedSite = parseContent(
  siteConfigSchema,
  {
    settings: parseContent(
      siteSettingsSchema,
      siteSettings,
      `${source}/settings/site.json`,
    ),
    seo: parseContent(seoSchema, seo, `${source}/content/seo.json`),
    company: parseContent(
      companyDataSchema,
      company,
      `${source}/data/company.json`,
    ),
    navigation: parseContent(
      navigationSchema,
      navigation,
      `${source}/content/navigation.json`,
    ),
    businessSolutions: parseContent(
      businessSolutionsSchema,
      businessSolutions,
      `${source}/data/businessSolutions.json`,
    ),
    integrations: parseContent(
      integrationsSchema,
      integrations,
      `${source}/settings/integrations.json`,
    ),
    footer: parseContent(footerSchema, footer, `${source}/content/footer.json`),
  },
  "data/content/data/site",
);

export const site: SiteConfig = {
  ...validatedSite,
  integrations: {
    ...validatedSite.integrations,
    yandexMap: {
      ...validatedSite.integrations.yandexMap,
      enabled:
        siteMode === "live" && validatedSite.integrations.yandexMap.enabled,
    },
    yandexReviews: {
      ...validatedSite.integrations.yandexReviews,
      enabled:
        siteMode === "live" && validatedSite.integrations.yandexReviews.enabled,
    },
  },
  menu: validatedSite.menu.filter(
    (item) => item.href !== "/#services" || visibleServices.length > 0,
  ),
};

