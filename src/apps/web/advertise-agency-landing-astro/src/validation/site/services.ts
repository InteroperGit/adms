import { z } from "astro/zod";
import { text, uniqueValues } from "@/validation/core/shared";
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
    actionLabel: text,
    copyApproved: z.boolean(),
    cards: z
      .array(
        z
          .object({
            id: text,
            name: text,
            description: text,
            variant: cardVariantSchema.optional(),
            titleSize: cardTitleSizeSchema,
            cardStyle: cardStyleSchema.optional(),
            layout: cardLayoutSchema.optional(),
            actionStyle: cardActionStyleSchema.optional(),
            wide: z.boolean(),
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
