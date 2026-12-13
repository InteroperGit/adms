import { z } from "astro/zod";
import type { ServicePromoCardContent } from "@/types/features/services/servicePromoCard";
import {
  cardActionStyleSchema,
  cardLayoutSchema,
  cardStyleSchema,
  cardTitleSizeSchema,
  cardVariantSchema,
} from "@/validation/features/services/servicePromoCard";
import { mediaSource, text } from "@/validation/core/shared";
import type { AssertContract, SameContract } from "@/validation/core/shared";

export const servicePromoCardSchema = z
  .object({
    title: text,
    variant: cardVariantSchema.optional(),
    glow: z.boolean().optional(),
    width: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
    height: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
    titleSize: cardTitleSizeSchema.optional(),
    cardStyle: cardStyleSchema.optional(),
    layout: cardLayoutSchema.optional(),
    actionStyle: cardActionStyleSchema.optional(),
    href: z.union([mediaSource, z.string().trim().length(0)]).optional(),
    description: text,
    actionLabel: z.string().optional(),
    image: mediaSource.optional(),
  })
  .strict();

export type ServicePromoCardSchemaContract = AssertContract<
  SameContract<z.output<typeof servicePromoCardSchema>, ServicePromoCardContent>
>;
