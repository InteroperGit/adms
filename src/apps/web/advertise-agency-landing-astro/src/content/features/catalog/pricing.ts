import data from "@site-data/site/content/sections/pricing.json";
import examplesData from "@site-data/site/data/pricing.json";
import { siteMode } from "@/content/settings/siteMode";
import { projects } from "./projects";
import {
  pricingSchema,
  createPricingExamplesSchema,
} from "@/validation/catalog/pricing";
import { parseContent } from "@/validation/core/parseContent";
import {
  getPublishedPricingExamples,
  getVisiblePricingExamples,
} from "@/validation/policies/pricingPublication";
import { getPublishedProjectPaths } from "@/validation/policies/projectPublication";

// Genuine prices may link only to generated, approved agency case routes.
// Demo destinations exist for previews but cannot substantiate real prices.
export const pricing = parseContent(
  pricingSchema,
  data,
  "data/content/data/site/content/sections/pricing.json",
);

export const pricingExamples = parseContent(
  createPricingExamplesSchema(getPublishedProjectPaths(projects), siteMode),
  examplesData,
  "data/content/data/site/data/pricing.json",
);

export const publishedPricingExamples = getPublishedPricingExamples(
  pricingExamples,
  pricing.copyApproved,
);
export const visiblePricingExamples = getVisiblePricingExamples(
  pricingExamples,
  pricing.copyApproved,
);
export { formatPricingPrice } from "@/validation/policies/pricingPublication";
