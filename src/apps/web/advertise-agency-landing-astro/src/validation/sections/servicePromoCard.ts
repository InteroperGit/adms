import { z } from "astro/zod";
import type { ServicePromoCardContent } from "@/types/sections/servicePromoCard";
import { mediaSource, text } from "@/validation/core/shared";
import type { AssertContract, SameContract } from "@/validation/core/shared";

export const servicePromoCardSchema = z
  .object({
    title: text,
    headingLevel: z
      .union([z.literal(2), z.literal(3), z.literal(4)])
      .optional(),
    variant: z.enum(["dark", "light", "accent", "neutral"]),
    glow: z.boolean().optional(),
    width: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
    height: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
    titleSize: z.enum(["small", "medium", "large"]).optional(),
    cardStyle: z.enum(["text", "link"]).optional(),
    href: z.union([mediaSource, z.string().trim().length(0)]).optional(),
    description: text,
    actionLabel: z.string().optional(),
    image: mediaSource.optional(),
  })
  .strict();

export type ServicePromoCardSchemaContract = AssertContract<
  SameContract<z.output<typeof servicePromoCardSchema>, ServicePromoCardContent>
>;
