import { z } from "astro/zod";
import { mediaSource, text } from "@/validation/core/shared";

export const focalPoint = z
  .object({
    x: z.number().min(0).max(100),
    y: z.number().min(0).max(100),
  })
  .strict();

export const serviceImageSchema = z
  .object({
    src: mediaSource,
    alt: text,
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    source: text,
    projectContext: text,
    publicationPermission: text,
    approved: z.boolean(),
    desktopFocalPoint: focalPoint,
    mobileFocalPoint: focalPoint,
  })
  .strict();
