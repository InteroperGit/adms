import data from "@site-data/site/content/pricing.json";
import { siteMode } from "./siteMode";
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
    siteMode,
  ),
  data,
  "data/content/data/site/content/pricing.json",
);

export const publishedPricingExamples = getPublishedPricingExamples(pricing);
export const visiblePricingExamples = getVisiblePricingExamples(
  pricing,
  siteMode,
);
export { formatPricingPrice } from "../validation/policies/pricingPublication";

