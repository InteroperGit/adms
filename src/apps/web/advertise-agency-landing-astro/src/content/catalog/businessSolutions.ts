import data from "@site-data/site/content/businessSolutions.json";
import { parseContent } from "../../validation/parseContent";
import { businessSolutionsSchema } from "../../validation/businessSolutions";

export const businessSolutions = parseContent(
  businessSolutionsSchema,
  data,
  "data/content/data/site/content/businessSolutions.json",
);
