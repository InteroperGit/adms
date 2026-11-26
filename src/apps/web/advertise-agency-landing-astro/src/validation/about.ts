import { z } from "astro/zod";

export const aboutSchema = z
  .object({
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
