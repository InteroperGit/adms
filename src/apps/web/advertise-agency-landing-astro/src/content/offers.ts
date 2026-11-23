import data from "@site-data/site/sections/offers.json";
import { offersSchema } from "../validation/offers";
import { parseContent } from "../validation/parseContent";

export const offers = parseContent(
  offersSchema,
  data,
  "data/content/data/site/sections/offers.json",
);

/** Preserve editorial order; consumers filter enabled items separately. */
export const enabledOffers = offers.items.filter((item) => item.enabled);
