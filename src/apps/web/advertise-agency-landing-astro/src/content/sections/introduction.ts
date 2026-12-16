import data from "@site-data/site/content/sections/introduction.json";
import { introductionSchema } from "@/validation/sections/introduction";
import { parseContent } from "@/validation/core/parseContent";
import { buildServiceCards } from "@/content/features/catalog/services";

export const introduction = parseContent(
  introductionSchema,
  data,
  "data/content/data/site/content/sections/introduction.json",
);

export const visibleIntroductionCards = buildServiceCards(
  introduction.cards,
  "data/content/data/site/content/sections/introduction.json",
);
