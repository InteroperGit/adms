import { z } from "astro/zod";
import type { IntroductionContent } from "../types/sections/introduction";
import { formattedText, text } from "./shared";
import { servicePromoCardSchema } from "./servicePromoCard";
import type { AssertContract, SameContract } from "./shared";

export const introductionSchema = z
  .object({
    heading: formattedText,
    summary: text,
    location: text,
    copyApproved: z.boolean(),
    action: z
      .object({
        label: text,
        href: z.literal("/#order-inquiry"),
      })
      .strict(),
    servicesLabel: text,
    cardColumns: z.union([z.literal(2), z.literal(3)]),
    cards: z.array(servicePromoCardSchema).min(1),
  })
  .strict()
  .refine(
    (value) =>
      value.cards.every((card) => (card.width ?? 1) <= value.cardColumns),
    {
      path: ["cards"],
      message: "Card width must not exceed the number of columns",
    },
  );

export type IntroductionSchemaContract = AssertContract<
  SameContract<z.output<typeof introductionSchema>, IntroductionContent>
>;
