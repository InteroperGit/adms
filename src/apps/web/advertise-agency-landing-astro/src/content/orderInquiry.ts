import data from "@site-data/site/pages/orderInquiry.json";
import { orderInquirySchema } from "../validation/orderInquiry";
import { parseContent } from "../validation/parseContent";

export const orderInquiry = parseContent(
  orderInquirySchema,
  data,
  "data/content/data/site/pages/orderInquiry.json",
);
