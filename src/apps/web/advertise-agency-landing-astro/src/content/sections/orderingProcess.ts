import data from "@site-data/site/content/sections/orderingProcess.json";
import { orderingProcessSchema } from "@/validation/sections/orderingProcess";
import { parseContent } from "@/validation/core/parseContent";

/** Draft copy is available to implementation but is not approved. */
export const orderingProcess = parseContent(
  orderingProcessSchema,
  data,
  "data/content/data/site/content/sections/orderingProcess.json",
);
