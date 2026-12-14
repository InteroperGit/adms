import dataCopy from "@site-data/site/content/sections/orderInquiry.json";
import integrations from "@site-data/site/settings/integrations.json";
const data = {
  ...dataCopy,
  orderFormSubmission: integrations.orderFormSubmission,
};
import { orderInquirySchema } from "@/validation/forms/orderInquiry";
import { parseContent } from "@/validation/core/parseContent";
import { siteMode } from "@/content/settings/siteMode";

const validatedInquiry = parseContent(
  orderInquirySchema,
  data,
  "data/content/data/site/content/sections/orderInquiry.json",
);

export const orderInquiry = {
  ...validatedInquiry,
  orderFormSubmission: {
    ...validatedInquiry.orderFormSubmission,
    enabled:
      siteMode === "production" && validatedInquiry.orderFormSubmission.enabled,
  },
};
