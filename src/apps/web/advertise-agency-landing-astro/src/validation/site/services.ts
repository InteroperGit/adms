import { z } from "astro/zod";
import { mediaSource, text, uniqueValues } from "@/validation/core/shared";
import type { AssertContract, SameContract } from "@/validation/core/shared";
import type { ServicesPageContent } from "@/types/site/services";
import {
  cardLayoutSchema,
  cardTitleSizeSchema,
  cardVariantSchema,
  serviceCardActionSchema,
} from "@/validation/features/services/serviceCard";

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
            title: text,
            description: text,
            image: mediaSource.optional(),
            variant: cardVariantSchema.optional(),
            titleSize: cardTitleSizeSchema.optional(),
            layout: cardLayoutSchema.optional(),
            width: z.number().int().min(1).max(12),
            height: z.number().int().positive(),
            action: serviceCardActionSchema.optional(),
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
