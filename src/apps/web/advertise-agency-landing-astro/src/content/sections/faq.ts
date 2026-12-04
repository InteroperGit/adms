import data from "@site-data/site/content/faq.json";
import { faqSchema } from "../../validation/faq";
import { parseContent } from "../../validation/parseContent";

/** Validated FAQ copy is shared by section consumers. */
export const faq = parseContent(
  faqSchema,
  data,
  "data/content/data/site/content/faq.json",
);
