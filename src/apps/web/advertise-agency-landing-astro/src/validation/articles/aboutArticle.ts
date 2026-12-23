// Validate metadata and normalized blocks for the About article.
import { z } from "astro/zod";
import { contentBlocksSchema } from "@/validation/articles/contentBlocks";
import { text } from "@/validation/core/shared";
import { publicationStatusSchema } from "@/validation/core/publicationStatus";

export const aboutArticleMetadataSchema = z
  .object({
    title: text,
    subtitle: text,
    description: text,
    status: publicationStatusSchema,
  })
  .strict();

export const aboutArticleSchema = aboutArticleMetadataSchema
  .extend({ content: contentBlocksSchema.min(1) })
  .strict();
