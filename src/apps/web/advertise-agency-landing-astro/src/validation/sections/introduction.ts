import { safeLink } from "@/validation/core/shared";
import { z } from "astro/zod";
import type { IntroductionContent } from "@/types/sections/introduction";
import { formattedText, text } from "@/validation/core/shared";
import { servicePromoCardSchema } from "@/validation/sections/servicePromoCard";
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
    cardColumns: z.union([z.literal(2), z.literal(3)]),
    cards: z.array(servicePromoCardSchema).min(1),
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
