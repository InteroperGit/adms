// MDX frontmatter and JSON fallback share metadata and block validation.
import { z } from "astro/zod";
import { contentBlocksSchema } from "@/validation/articles/contentBlocks";
import { text } from "@/validation/core/shared";

export const serviceArticleMetadataSchema = z
  .object({
    title: text,
    description: text,
    approved: z.boolean(),
  })
  .strict();

export const serviceArticleSchema = serviceArticleMetadataSchema
  .extend({
    content: contentBlocksSchema.min(1),
  })
  .strict();

// Strict shapes distinguish a file reference from legacy inline JSON.
export const serviceArticleSourceSchema = z.union([
  z
    .object({
      format: z.literal("mdx"),
      entry: text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    })
    .strict(),
  z
    .object({
      format: z.literal("json"),
      entry: text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
      reason: text,
    })
    .strict(),
  z
    .object({
      format: z.literal("json"),
      reason: text,
      ...serviceArticleSchema.shape,
    })
    .strict(),
]);
