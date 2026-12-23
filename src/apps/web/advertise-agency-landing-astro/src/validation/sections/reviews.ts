import { safeLink } from "@/validation/core/shared";
import { z } from "astro/zod";
import type { Review, ReviewsContent } from "@/types/sections/review";
import { text, id, mediaSource, uniqueIds } from "@/validation/core/shared";
import type { AssertContract, SameContract } from "@/validation/core/shared";

export const reviewSchema = z
  .object({
    id,
    name: text,
    position: text,
    company: text,
    text,
    avatar: mediaSource,
    avatarAlt: text,
    avatarWidth: z.number().int().positive(),
    avatarHeight: z.number().int().positive(),
  })
  .strict();

export const reviewsSchema = z.array(reviewSchema).superRefine(uniqueIds);

export const reviewsContentSchema = z
  .object({
    section: z
      .object({
        title: text,
        subtitle: text,
        action: z.object({ label: text, href: safeLink }).strict(),
      })
      .strict(),
    page: z
      .object({
        title: text,
        subtitle: text,
        description: text,
      })
      .strict(),
    pageLinkLabel: text,
    placeholder: z
      .object({
        src: z.object({ light: mediaSource, dark: mediaSource }).strict(),
        alt: text,
        width: z.number().int().positive(),
        height: z.number().int().positive(),
      })
      .strict(),
  })
  .strict();

export type ReviewSchemaContract = AssertContract<
  SameContract<z.output<typeof reviewSchema>, Review>
>;
export type ReviewsSchemaContract = AssertContract<
  SameContract<z.output<typeof reviewsSchema>, Review[]>
>;
export type ReviewsContentSchemaContract = AssertContract<
  SameContract<z.output<typeof reviewsContentSchema>, ReviewsContent>
>;
