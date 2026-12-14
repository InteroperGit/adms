import { safeLink } from "@/validation/core/shared";
import { z } from "astro/zod";
import type { IntroductionContent } from "@/types/sections/introduction";
import type { ServiceCardContent } from "@/types/features/services/serviceCard";
import { formattedText, mediaSource, text } from "@/validation/core/shared";
import {
  cardActionStyleSchema,
  cardLayoutSchema,
  cardTitleSizeSchema,
  cardVariantSchema,
} from "@/validation/features/services/serviceCard";
import type { AssertContract, SameContract } from "@/validation/core/shared";

const serviceCardSchema = z
  .object({
    title: text,
    variant: cardVariantSchema.optional(),
    glow: z.boolean().optional(),
    width: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
    height: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
    titleSize: cardTitleSizeSchema.optional(),
    layout: cardLayoutSchema.optional(),
    actionStyle: cardActionStyleSchema.optional(),
    description: text,
    actionLabel: z.string().optional(),
    image: mediaSource.optional(),
    action: z.object({ label: text, href: text }).strict().optional(),
  })
  .strict();

export type ServiceCardSchemaContract = AssertContract<
  SameContract<z.output<typeof serviceCardSchema>, ServiceCardContent>
>;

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
    cardColumns: z.union([z.literal(2), z.literal(3)]),
    cards: z.array(serviceCardSchema).min(1),
  })
  .strict()
  .superRefine((value, context) => {
    value.cards.forEach((card, index) => {
      if ((card.width ?? 1) > value.cardColumns) {
        context.addIssue({
          code: "custom",
          path: ["cards", index, "width"],
          message: "Card width must not exceed the number of columns",
        });
      }
    });
  });

export type IntroductionSchemaContract = AssertContract<
  SameContract<z.output<typeof introductionSchema>, IntroductionContent>
>;
