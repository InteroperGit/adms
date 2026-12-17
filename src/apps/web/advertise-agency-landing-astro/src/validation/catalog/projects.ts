import { z } from "astro/zod";
import type { ProjectCategory } from "@/types/catalog/projects";
import type { Project } from "@/types/catalog/projects";
import { contentBlocksSchema } from "@/validation/articles/contentBlocks";
import { publicationStatusSchema } from "@/validation/core/publicationStatus";
import { date, text, id, uniqueIds } from "@/validation/core/shared";
import type { AssertContract, SameContract } from "@/validation/core/shared";
import {
  getPublicationIssues,
  getVisibleBlocks,
} from "@/validation/policies/blockPublication";

/** Public contract: metadata plus one ordered content block stream. */
const approval = z
  .object({
    source: text,
    approvedBy: text,
    approvedAt: date,
  })
  .strict();

const projectMetadataBaseSchema = z
  .object({
    id,
    category: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      .nullable()
      .optional(),
    status: publicationStatusSchema,
    title: text,
    client: text,
    date: date.optional(),
    attribution: z.enum(["named", "generic"]),
    description: text,
    evidence: z
      .object({
        copy: approval.nullable(),
        specifications: approval.nullable(),
        timing: approval.nullable(),
        outcome: approval.nullable(),
        attribution: approval.nullable(),
      })
      .strict()
      .optional(),
  })
  .strict();

export const projectArticleMetadataSchema = z
  .object({
    projectId: id,
  })
  .strict();

export const projectArticleSourceSchema = z.discriminatedUnion("format", [
  z.object({ format: z.literal("mdx"), entry: text }).strict(),
  z
    .object({
      format: z.literal("json"),
      reason: text,
      content: contentBlocksSchema,
    })
    .strict(),
]);

/** Bind strict metadata schemas to the validated category registry. */
export function createProjectSchemas(categorySlugs: ProjectCategory[]) {
  const categories = categorySlugs as [ProjectCategory, ...ProjectCategory[]];
  const projectMetadataSchema = projectMetadataBaseSchema
    .extend({
      category: z.enum(categories).nullable().optional(),
    })
    .strict();
  const projectSchema = projectMetadataSchema
    .extend({ content: contentBlocksSchema })
    .strict()
    .superRefine((project, context) => {
      getPublicationIssues(project.content, project.status).forEach(
        ({ block, message }) =>
          context.addIssue({
            code: "custom",
            path: ["content", block],
            message,
          }),
      );
      if (
        project.status !== "draft" &&
        !getVisibleBlocks(project.content).length
      ) {
        context.addIssue({
          code: "custom",
          path: ["content"],
          message: "Visible projects need article content",
        });
      }
      project.content.forEach((block, index) => {
        if (block.type !== "order-form") {
          return;
        }
        if (
          block.context !== "project" ||
          (block.category && block.category !== project.category)
        ) {
          context.addIssue({
            code: "custom",
            path: ["content", index],
            message: "Project form context/category must match its article",
          });
        }
      });
    });
  return {
    projectMetadataSchema,
    projectSchema,
    projectsSchema: z.array(projectSchema).superRefine(uniqueIds),
    projectRecordsSchema: z
      .array(
        projectMetadataSchema
          .extend({ article: projectArticleSourceSchema })
          .strict(),
      )
      .superRefine(uniqueIds),
  };
}

export type ProjectContract = AssertContract<
  SameContract<
    z.output<ReturnType<typeof createProjectSchemas>["projectSchema"]>,
    Project
  >
>;
export type ProjectsContract = AssertContract<
  SameContract<
    z.output<ReturnType<typeof createProjectSchemas>["projectsSchema"]>,
    Project[]
  >
>;
