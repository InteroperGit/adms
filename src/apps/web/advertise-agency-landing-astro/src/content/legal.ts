// src/content/legal.ts
import privacyData from "@site-data/site/content/legal/privacyPolicy.json";
import termsData from "@site-data/site/content/legal/termsOfUse.json";
import type { LegalDocument } from "@/types";
import { parseContent } from "@/validation/parseContent";
import { legalDocumentSchema } from "@/validation/legal";

export const privacyPolicy: LegalDocument = parseContent(
  legalDocumentSchema,
  privacyData,
  "data/content/data/site/content/legal/privacyPolicy.json",
);
export const termsOfUse: LegalDocument = parseContent(
  legalDocumentSchema,
  termsData,
  "data/content/data/site/content/legal/termsOfUse.json",
);

