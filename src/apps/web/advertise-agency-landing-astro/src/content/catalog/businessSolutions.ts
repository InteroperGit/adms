import data from "@site-data/site/content/businessSolutions.json";
import { parseContent } from "../../validation/core/parseContent";
import { businessSolutionsSchema } from "../../validation/catalog/businessSolutions";

export const businessSolutions = parseContent(
  businessSolutionsSchema,
  data,
  "data/content/data/site/content/businessSolutions.json",
);
