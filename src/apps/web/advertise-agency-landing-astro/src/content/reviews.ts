import data from "@site-data/site/data/reviews.json";
import { reviewsSchema } from "../validation/reviews";
import { parseContent } from "../validation/parseContent";

export const reviews = parseContent(
  reviewsSchema,
  data,
  "data/content/data/site/data/reviews.json",
);

