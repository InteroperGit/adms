import { z } from "astro/zod";
import type { IntroductionContent } from "../types/introduction";
import { text } from "./shared";
import { servicePromoCardSchema } from "./servicePromoCard";
import type { AssertContract, SameContract } from "./shared";

export const introductionSchema = z
  .object({
    heading: text.refine(
      (value) => /^[^<>]*(?:<b>[^<>]*[^\s<>][^<>]*<\/b>[^<>]*)?$/.test(value),
      "Heading may contain one nonempty <b> element",
    ),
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
