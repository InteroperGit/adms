import data from "@site-data/site/content/sections/introduction.json";
import { introductionSchema } from "@/validation/sections/introduction";
import { parseContent } from "@/validation/core/parseContent";
import { services, visibleServices } from "@/content/features/catalog/services";

export const introduction = parseContent(
  introductionSchema,
  data,
  "data/content/data/site/content/sections/introduction.json",
);

const knownIds = new Set(services.items.map((service) => service.id));
const visibleIds = new Set(visibleServices.map((service) => service.id));

for (const card of introduction.cards) {
  if (!knownIds.has(card.id)) {
    throw new Error(`Unknown introduction service card: ${card.id}`);
  }
}

export const visibleIntroductionCards = introduction.cards.filter((card) =>
  visibleIds.has(card.id),
);
