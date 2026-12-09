import data from "@site-data/site/data/faq.json";
import content from "@site-data/site/content/sections/faq.json";
import { faqContentSchema, faqSchema } from "@/validation/sections/faq";
import { parseContent } from "@/validation/core/parseContent";

/** Validated FAQ questions and section copy. */
export const faq = parseContent(
  faqSchema,
  data,
  "data/content/data/site/data/faq.json",
);
export const faqContent = parseContent(
  faqContentSchema,
  content,
  "data/content/data/site/content/sections/faq.json",
);
