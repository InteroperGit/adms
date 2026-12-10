import { z } from "astro/zod";
import type { ContactSectionContent } from "@/types/site/site";
import { imageSchema, sectionSchema } from "@/validation/site/site";
import { mediaSource } from "@/validation/core/shared";
import type { AssertContract, SameContract } from "@/validation/core/shared";

export const contactsContentSchema = sectionSchema.extend({
  panelTitle: z.string(),
  fallback: imageSchema.extend({ darkSrc: mediaSource.optional() }),
});

export type ContactsContentSchemaContract = AssertContract<
  SameContract<z.output<typeof contactsContentSchema>, ContactSectionContent>
>;
