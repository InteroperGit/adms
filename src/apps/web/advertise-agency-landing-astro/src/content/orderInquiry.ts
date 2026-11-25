import dataCopy from "@site-data/site/content/orderInquiry.json";
import integrations from "@site-data/site/settings/integrations.json";
const data = { ...dataCopy, submission: integrations.submission };
import { orderInquirySchema } from "../validation/orderInquiry";
import { parseContent } from "../validation/parseContent";

export const orderInquiry = parseContent(
  orderInquirySchema,
  data,
  "data/content/data/site/content/orderInquiry.json",
);
