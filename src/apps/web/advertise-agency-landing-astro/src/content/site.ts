// src/content/site.ts
import siteSettings from "@site-data/site/settings/site.json";
import contacts from "@site-data/site/data/contacts.json";
import company from "@site-data/site/data/company.json";
const { stats: _stats, ...siteCompany } = company;
import navigation from "@site-data/site/settings/navigation.json";
import integrations from "@site-data/site/settings/integrations.json";
const { yandexMap, yandexReviews, submission: _submission } = integrations;
const yandex = {
  mapEnabled: yandexMap.enabled,
  mapFallback: yandexMap.fallback,
  mapSrc: yandexMap.src,
  yandexReviews,
};
import footer from "@site-data/site/content/footer.json";
import sections from "@site-data/site/content/home.json";
const siteData = {
  ...siteSettings,
  ...contacts,
  ...siteCompany,
  ...navigation,
  ...yandex,
  ...footer,
  ...sections,
};
import type { SiteConfig } from "@/types/site";
import { parseContent } from "@/validation/parseContent";
import { siteSchema } from "@/validation/site";
import { visibleServices } from "./services";
import { siteMode } from "./siteMode";

const validatedSite = parseContent(
  siteSchema,
  siteData,
  "data/content/data/site/settings/site.json",
);

// Экспортируем типизированный объект конфигурации
export const site: SiteConfig = {
  ...validatedSite,
  mapEnabled: siteMode === "live" && validatedSite.mapEnabled,
  yandexReviews: {
    ...validatedSite.yandexReviews,
    enabled: siteMode === "live" && validatedSite.yandexReviews.enabled,
  },
  menu: validatedSite.menu.filter(
    (item) => item.href !== "/#services" || visibleServices.length > 0,
  ),
};
