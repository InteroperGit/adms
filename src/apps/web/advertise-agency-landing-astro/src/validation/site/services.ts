import { z } from "astro/zod";
import { mediaSource, text, uniqueValues } from "@/validation/core/shared";
import type { AssertContract, SameContract } from "@/validation/core/shared";
import type { ServicesPageContent } from "@/types/site/services";
import {
  cardActionStyleSchema,
  cardLayoutSchema,
  cardStyleSchema,
  cardTitleSizeSchema,
  cardVariantSchema,
} from "@/validation/features/services/servicePromoCard";

export const servicesPageSchema = z
  .object({
    heading: text,
    subtitle: text,
    introduction: text,
    empty: text,
    copyApproved: z.boolean(),
    cards: z
      .array(
        z
          .object({
            id: text,
            name: text,
            description: text,
            image: mediaSource.optional(),
            variant: cardVariantSchema.optional(),
            titleSize: cardTitleSizeSchema,
            cardStyle: cardStyleSchema.optional(),
            layout: cardLayoutSchema.optional(),
            actionStyle: cardActionStyleSchema.optional(),
            width: z.number().int().min(1).max(12),
            height: z.number().int().positive(),
            action: z.object({ href: text, label: text }).strict().optional(),
            copyApproved: z.boolean(),
          })
          .strict(),
      )
      .superRefine((cards, context) => {
        uniqueValues(cards, (card) => card.id, context, "id");
      }),
  })
  .strict();

export type ServicesPageContract = AssertContract<
  SameContract<z.output<typeof servicesPageSchema>, ServicesPageContent>
>;
