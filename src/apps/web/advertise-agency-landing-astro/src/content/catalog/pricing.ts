import data from "@site-data/site/content/sections/pricing.json";
import { siteMode } from "@/content/siteMode";
import { projects } from "./projects";
import { createPricingSchema } from "@/validation/catalog/pricing";
import { parseContent } from "@/validation/core/parseContent";
import {
  getPublishedPricingExamples,
  getVisiblePricingExamples,
} from "@/validation/policies/pricingPublication";
import { getPublishedProjectPaths } from "@/validation/policies/projectPublication";

// Genuine prices may link only to generated, approved agency case routes.
// Demo destinations exist for previews but cannot substantiate real prices.
export const pricing = parseContent(
  createPricingSchema(getPublishedProjectPaths(projects), siteMode),
  data,
  "data/content/data/site/content/sections/pricing.json",
);

export const publishedPricingExamples = getPublishedPricingExamples(pricing);
export const visiblePricingExamples = getVisiblePricingExamples(pricing);
export { formatPricingPrice } from "@/validation/policies/pricingPublication";
