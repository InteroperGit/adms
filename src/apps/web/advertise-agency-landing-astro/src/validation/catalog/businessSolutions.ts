import { safeLink } from "@/validation/core/shared";
import { projectIdSchema } from "@/validation/catalog/projects";
import { z } from "astro/zod";
import type {
  BusinessSolutionItem,
  BusinessSolutionsContent,
} from "@/types/catalog/businessSolutions";
import { mediaSource, text, uniqueValues } from "@/validation/core/shared";
import { carouselContentSchema } from "@/validation/media/imageCarousel";
import type { AssertContract, SameContract } from "@/validation/core/shared";

// Arrays keep long Russian paragraphs readable in the editable JSON source.
const copy = z.array(text).min(1);

const media = z
  .object({
    src: mediaSource,
    alt: text,
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    source: text,
    rights: text,
  })
  .strict();

const projectHref = z
  .string()
  .refine((value) => {
    const match = /^\/projects\/([^/]+)\/?$/.exec(value);
    return Boolean(match && projectIdSchema.safeParse(match[1]).success);
  }, "Project links must target an internal project route")
  .nullable();

const attribution = z
  .object({
    customerName: text.nullable(),
    projectId: projectIdSchema.nullable(),
    href: projectHref,
    evidence: text.nullable(),
    media: z.array(media),
  })
  .strict()
  .superRefine((value, context) => {
    if (value.customerName && !value.evidence) {
      context.addIssue({
        code: "custom",
        path: ["evidence"],
        message: "Customer attribution requires an evidence reference",
      });
    }
    if (value.media.length > 0 && !value.customerName) {
      context.addIssue({
        code: "custom",
        path: ["customerName"],
        message: "Project media requires a named customer attribution",
      });
    }
  });

const item = z
  .object({
    id: text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: text,
    summary: copy,
    customerTask: copy,
    solution: copy,
    example: z
      .object({
        title: text,
        text: copy,
      })
      .strict(),
    inquiry: z
      .object({
        label: text,
        href: safeLink,
      })
      .strict(),
    carousel: carouselContentSchema
      .extend({
        itemLabel: text,
        mediaSource: text,
        mediaRights: text,
      })
      .strict(),
    attribution,
  })
  .strict();

const uniqueItems = z
  .array(item)
  .length(4)
  .superRefine((items, context) => {
    uniqueValues(items, (entry) => entry.id, context, "id");
  });

export const businessSolutionsContentSchema = z
  .object({ heading: text, introduction: copy })
  .strict();

export const businessSolutionsSchema = uniqueItems;

export type BusinessSolutionsSchemaContract = AssertContract<
  SameContract<z.output<typeof businessSolutionsSchema>, BusinessSolutionItem[]>
>;
export type BusinessSolutionsContentSchemaContract = AssertContract<
  SameContract<
    z.output<typeof businessSolutionsContentSchema>,
    BusinessSolutionsContent
  >
>;
