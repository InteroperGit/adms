import sectionContent from "@site-data/site/content/reviews.json";
import data from "@site-data/site/data/reviews.json";
import { reviewsSchema } from "../../validation/sections/reviews";
import { parseContent } from "../../validation/core/parseContent";

export const reviews = parseContent(
  reviewsSchema,
  data,
  "data/content/data/site/data/reviews.json",
);

export const reviewsSection = sectionContent;
