import contentData from "@site-data/site/content/sections/businessSolutions.json";
import itemsData from "@site-data/site/data/businessSolutions.json";
import { parseContent } from "@/validation/core/parseContent";
import {
  businessSolutionsContentSchema,
  businessSolutionsSchema,
} from "@/validation/catalog/businessSolutions";

export const businessSolutions = parseContent(
  businessSolutionsSchema,
  itemsData,
  "data/content/data/site/data/businessSolutions.json",
);
export const businessSolutionsContent = parseContent(
  businessSolutionsContentSchema,
  contentData,
  "data/content/data/site/content/sections/businessSolutions.json",
);
