import data from "@site-data/site/settings/integrations.json";
import { parseContent } from "@/validation/core/parseContent";
import { integrationsSchema } from "@/validation/site/site";

export const integrations = parseContent(
  integrationsSchema,
  data,
  "data/content/data/site/settings/integrations.json",
);
