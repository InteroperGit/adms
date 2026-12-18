import { z } from "astro/zod";
import type { ProjectCategory } from "@/types/catalog/projects";
import type { Project } from "@/types/catalog/projects";
import { contentBlocksSchema } from "@/validation/articles/contentBlocks";
import { serviceArticleMetadataSchema } from "@/validation/articles/serviceArticles";
import { publicationStatusSchema } from "@/validation/core/publicationStatus";
import { date, text, uniqueValues } from "@/validation/core/shared";
import type { AssertContract, SameContract } from "@/validation/core/shared";
import {
  getPublicationIssues,
  getVisibleBlocks,
} from "@/validation/policies/blockPublication";

/** Stable, URL-safe ID; page is reserved for catalog pagination. */
export const projectIdSchema = z
  .string()
  .max(100)
  .regex(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/)
  .refine((value) => value !== "page", "Reserved project ID");

/** Public contract: project metadata plus one resolved article. */
const projectMetadataBaseSchema = z
  .object({
    id: projectIdSchema,
    category: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      .nullable()
      .optional(),
    status: publicationStatusSchema,
    title: text,
    client: text,
    date: date.optional(),
    description: text,
  })
  .strict();

export const projectArticleMetadataSchema = z
  .object({
    projectId: projectIdSchema,
  })
  .strict();

export const projectArticleSourceSchema = z.discriminatedUnion("format", [
  z.object({ format: z.literal("mdx"), entry: projectIdSchema }).strict(),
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
    .extend({
      article: serviceArticleMetadataSchema
        .extend({
          content: contentBlocksSchema,
        })
        .strict(),
    })
    .strict()
    .superRefine((project, context) => {
      for (const field of ["title", "description", "status"] as const) {
        if (project.article[field] !== project[field]) {
          context.addIssue({
            code: "custom",
            path: ["article", field],
            message: "Article metadata must match its project",
          });
        }
      }
      getPublicationIssues(project.article.content, project.status).forEach(
        ({ block, message }) =>
          context.addIssue({
            code: "custom",
            path: ["article", "content", block],
            message,
          }),
      );
      if (
        project.status !== "draft" &&
        !getVisibleBlocks(project.article.content).length
      ) {
        context.addIssue({
          code: "custom",
          path: ["article", "content"],
          message: "Visible projects need article content",
        });
      }
      project.article.content.forEach((block, index) => {
        if (block.type !== "order-form") {
          return;
        }
        if (
          block.context !== "project" ||
          (block.category && block.category !== project.category)
        ) {
          context.addIssue({
            code: "custom",
            path: ["article", "content", index],
            message: "Project form context/category must match its article",
          });
        }
      });
    });
  return {
    projectMetadataSchema,
    projectSchema,
    projectsSchema: z
      .array(projectSchema)
      .superRefine((items, context) =>
        uniqueValues(items, (item) => item.id, context, "id"),
      ),
    projectRecordsSchema: z
      .array(
        projectMetadataSchema
          .extend({ article: projectArticleSourceSchema })
          .strict(),
      )
      .superRefine((items, context) =>
        uniqueValues(items, (item) => item.id, context, "id"),
      ),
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
