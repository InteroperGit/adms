import data from "@site-data/site/content/sections/offers.json";
import { offersSchema } from "@/validation/sections/offers";
import { parseContent } from "@/validation/core/parseContent";

export const offers = parseContent(
  offersSchema,
  data,
  "data/content/data/site/content/sections/offers.json",
);

/** Preserve editorial order; consumers filter enabled items separately. */
export const enabledOffers = offers.items.filter((item) => item.enabled);
