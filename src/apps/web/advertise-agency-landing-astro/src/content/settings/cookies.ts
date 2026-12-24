import data from "@site-data/site/settings/cookies.json";
import { parseContent } from "@/validation/core/parseContent";
import { cookieInventorySchema } from "@/validation/site/cookies";

export const cookieInventory = parseContent(
  cookieInventorySchema,
  data,
  "data/content/data/site/settings/cookies.json",
);
