import { z } from "astro/zod";
import {
  carouselItemSchema,
  carouselOptionsSchema,
} from "@/validation/media/imageCarousel";
import { provenance } from "@/validation/core/provenance";
import { text, uniqueValues } from "@/validation/core/shared";
import { publicationStatusSchema } from "@/validation/core/publicationStatus";

export const mediaItemSchema = z
  .object({
    ...carouselItemSchema.shape,
    id: text,
    status: publicationStatusSchema.optional(),
    provenance: provenance.optional(),
  })
  .strict()
  .superRefine((item, context) => {
    if (Boolean(item.href) !== Boolean(item.linkLabel)) {
      context.addIssue({
        code: "custom",
        path: ["href"],
        message: "Supply both href and linkLabel, or omit both",
      });
    }
  });

export const aboutMediaSchema = z
  .array(mediaItemSchema)
  .superRefine((items, context) =>
    uniqueValues(items, (item) => item.id, context, "id"),
  );

export const aboutSettingsSchema = z
  .object({
    options: carouselOptionsSchema,
  })
  .strict();
