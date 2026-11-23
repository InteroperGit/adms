import data from "@site-data/site/lists/reviews.json";
import { reviewsSchema } from "../validation/reviews";
import { parseContent } from "../validation/parseContent";

export const reviews = parseContent(
  reviewsSchema,
  data,
  "data/content/data/site/lists/reviews.json",
);
