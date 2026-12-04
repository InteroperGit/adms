import { z } from "astro/zod";
import { formattedText, text } from "./shared";

export const aboutSchema = z
  .object({
    introduction: z
      .object({
        heading: formattedText,
        description: text,
        materialsLabel: text,
        materials: z.array(text).min(1),
        contactsLabel: text,
        projectsLabel: text,
      })
      .strict()
      .optional(),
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
