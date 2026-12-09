import { z } from "astro/zod";

const text = z.string().trim().min(1);

export const notFoundSchema = z
  .object({
    title: text,
    description: text,
    heading: text,
    message: text,
    homeLabel: text,
    navigation: z
      .object({
        label: text,
        ariaLabel: text,
        servicesLabel: text,
        projectsLabel: text,
        contactsLabel: text,
      })
      .strict(),
  })
  .strict();
