import data from "@site-data/site/content/pages/services.json";
import { parseContent } from "@/validation/core/parseContent";
import { servicesPageSchema } from "@/validation/site/services";
import { services, visibleServices } from "@/content/catalog/services";
import { siteMode } from "@/content/siteMode";
import type { ServiceCatalogItem } from "@/types/features/services/serviceCatalog";

export const servicesPage = parseContent(
  servicesPageSchema,
  data,
  "data/content/data/site/content/pages/services.json",
);

const known = new Set(services.items.map((service) => service.id));
const visible = new Map(
  visibleServices.map((service) => [service.id, service]),
);

export const visiblePageCards = servicesPage.cards.flatMap((card) => {
  if (!known.has(card.id)) {
    throw new Error(`Unknown services page card: ${card.id}`);
  }
  const service = visible.get(card.id);
  if (
    !service ||
    (siteMode === "production" &&
      (!servicesPage.copyApproved || !card.copyApproved))
  ) {
    return [];
  }
  return [{ ...card, href: service.href }];
});

export const visiblePageCatalogItems: ServiceCatalogItem[] =
  visiblePageCards.map((card) => {
    return {
      id: card.id,
      title: card.name,
      description: card.description,
      href: card.href,
      width: card.width,
      height: card.height,
      variant: card.variant,
      titleSize: card.titleSize,
      cardStyle: card.cardStyle,
      layout: card.layout,
      actionStyle: card.actionStyle,
      image: card.image,
      action: card.action,
    };
  });
