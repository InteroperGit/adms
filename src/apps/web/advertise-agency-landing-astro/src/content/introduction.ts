import data from "@site-data/site/sections/introduction.json";
import { introductionSchema } from "../validation/introduction";
import { parseContent } from "../validation/parseContent";

export const introduction = parseContent(
  introductionSchema,
  data,
  "data/content/data/site/sections/introduction.json",
);
