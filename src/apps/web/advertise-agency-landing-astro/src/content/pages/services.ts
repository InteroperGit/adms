import data from "@site-data/site/content/pages/services.json";
import { parseContent } from "@/validation/core/parseContent";
import { servicesPageSchema } from "@/validation/site/services";
import { buildServiceCards } from "@/content/features/catalog/services";

export const servicesPage = parseContent(
  servicesPageSchema,
  data,
  "data/content/data/site/content/pages/services.json",
);

export const visiblePageCatalogItems = buildServiceCards(
  servicesPage.cards,
  "data/content/data/site/content/pages/services.json",
);
