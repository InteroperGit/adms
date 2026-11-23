import data from "@site-data/site/sections/pricing.json";
import { projects } from "./projects";
import { createPricingSchema } from "../validation/pricing";
import { parseContent } from "../validation/parseContent";
import {
  getPublishedPricingExamples,
  getVisiblePricingExamples,
} from "../validation/policies/pricingPublication";

// Genuine prices may link only to generated, approved agency case routes.
// Demo destinations exist for previews but cannot substantiate real prices.
export const pricing = parseContent(
  createPricingSchema(
    projects
      .filter((project) => project.status === "published")
      .map((project) => `/projects/${project.id}`),
  ),
  data,
  "data/content/data/site/sections/pricing.json",
);

export const publishedPricingExamples = getPublishedPricingExamples(pricing);
export const visiblePricingExamples = getVisiblePricingExamples(pricing);
export { formatPricingPrice } from "../validation/policies/pricingPublication";
