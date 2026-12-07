import { z } from "astro/zod";
import { formattedText, text } from "@/validation/core/shared";

export const aboutSchema = z
  .object({
    introduction: z
      .object({
        heading: formattedText,
        description: text,
        materialsLabel: text,
        materials: z.array(text).min(1),
        actions: z
          .object({
            contacts: z.object({ href: text, label: text }).strict(),
            projects: z.object({ href: text, label: text }).strict(),
          })
          .strict(),
      })
      .strict()
      .optional(),
    processSteps: z
      .array(z.object({ title: text, description: text }).strict())
      .min(1),
    processStrapline: text,
    title: z.string(),
    description1: z.string(),
    description2: z.string(),
    stats: z.array(
      z
        .object({
          value: z.string(),
          label: z.string(),
        })
        .strict(),
    ),
    icon: z.string(),
  })
  .strict();
