// MDX frontmatter and JSON fallback share metadata and block validation.
import { z } from "astro/zod";
import { contentBlocksSchema } from "@/validation/articles/contentBlocks";
import { text } from "@/validation/core/shared";
import { publicationStatusSchema } from "@/validation/core/publicationStatus";

export const serviceArticleMetadataSchema = z
  .object({
    title: text,
    description: text,
    status: publicationStatusSchema,
  })
  .strict();

export const serviceArticleSchema = serviceArticleMetadataSchema
  .extend({
    content: contentBlocksSchema.min(1),
  })
  .strict();

// Source records contain references; resolved articles use the schema above.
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
]);
