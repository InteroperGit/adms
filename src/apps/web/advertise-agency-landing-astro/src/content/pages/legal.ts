import privacyData from "@site-data/site/content/pages/legal/privacyPolicy.json";
import termsData from "@site-data/site/content/pages/legal/termsOfUse.json";
import type { LegalDocument } from "@/types/site/legal";
import { parseContent } from "@/validation/core/parseContent";
import { legalDocumentSchema } from "@/validation/site/legal";

export const privacyPolicy: LegalDocument = parseContent(
  legalDocumentSchema,
  privacyData,
  "data/content/data/site/content/pages/legal/privacyPolicy.json",
);
export const termsOfUse: LegalDocument = parseContent(
  legalDocumentSchema,
  termsData,
  "data/content/data/site/content/pages/legal/termsOfUse.json",
);
