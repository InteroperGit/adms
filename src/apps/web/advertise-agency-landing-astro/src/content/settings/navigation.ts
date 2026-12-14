import data from "@site-data/site/settings/navigation.json";
import { parseContent } from "@/validation/core/parseContent";
import { navigationSchema } from "@/validation/site/site";

export const navigation = parseContent(
  navigationSchema,
  data,
  "data/content/data/site/settings/navigation.json",
);
