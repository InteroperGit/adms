import { z } from "astro/zod";
import { text, uniqueValues } from "@/validation/core/shared";
import type { AssertContract, SameContract } from "@/validation/core/shared";
import type { ServicesPageContent } from "@/types/site/services";
import { serviceCardConfigSchema } from "@/validation/features/services/serviceCard";

export const servicesPageSchema = z
  .object({
    heading: text,
    subtitle: text,
    introduction: text,
    empty: text,
    status: z.enum(["draft", "published"]),
    cards: z
      .array(
        serviceCardConfigSchema.extend({
          width: z.number().int().min(1).max(12),
        }),
      )
      .superRefine((cards, context) => {
        uniqueValues(cards, (card) => card.id, context, "id");
      }),
  })
  .strict();

export type ServicesPageContract = AssertContract<
  SameContract<z.output<typeof servicesPageSchema>, ServicesPageContent>
>;
