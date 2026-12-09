import content from "@site-data/site/content/sections/productionAndGuarantees.json";
import data from "@site-data/site/data/productionAndGuarantees.json";
import { parseContent } from "@/validation/core/parseContent";
import {
  productionAndGuaranteesContentSchema,
  productionAndGuaranteesSchema,
} from "@/validation/sections/productionAndGuarantees";

export const productionAndGuaranteesContent = parseContent(
  productionAndGuaranteesContentSchema,
  content,
  "data/content/data/site/content/sections/productionAndGuarantees.json",
);

export const productionAndGuarantees = parseContent(
  productionAndGuaranteesSchema,
  data,
  "data/content/data/site/data/productionAndGuarantees.json",
);
