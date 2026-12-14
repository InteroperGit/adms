import { safeLink } from "@/validation/core/shared";
import { z } from "astro/zod";
import type { IntroductionContent } from "@/types/sections/introduction";
import { formattedText, text, uniqueValues } from "@/validation/core/shared";
import { serviceCatalogCardSchema } from "@/validation/features/services/serviceCard";
import type { AssertContract, SameContract } from "@/validation/core/shared";

export const introductionSchema = z
  .object({
    heading: formattedText,
    summary: text,
    location: text,
    copyApproved: z.boolean(),
    action: z
      .object({
        label: text,
        href: safeLink,
      })
      .strict(),
    servicesAction: z.object({ href: text, label: text }).strict(),
    cards: z
      .array(serviceCatalogCardSchema)
      .min(1)
      .superRefine((cards, context) => {
        uniqueValues(cards, (card) => card.id, context, "id");
      }),
  })
  .strict();

export type IntroductionSchemaContract = AssertContract<
  SameContract<z.output<typeof introductionSchema>, IntroductionContent>
>;
