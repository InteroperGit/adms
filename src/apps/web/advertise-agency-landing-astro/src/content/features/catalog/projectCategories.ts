import data from "@site-data/site/data/projectCategories.json";
import { z } from "astro/zod";
import type { ProjectCategoryConfig } from "@/types/catalog/projects";
import type { AssertContract, SameContract } from "@/validation/core/shared";

const cssColor = z
  .string()
  .regex(
    /^#[0-9A-Fa-f]{6}$/,
    "Category colors must be six-digit hexadecimal values",
  );

const categorySchema = z
  .object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    label: z.string().min(1),
    color: cssColor,
    textColor: cssColor,
  })
  .strict();

const categoriesSchema = z
  .array(categorySchema)
  .min(1)
  .superRefine((categories, context) => {
    const seen = new Set<string>();
    categories.forEach((category, index) => {
      if (seen.has(category.slug)) {
        context.addIssue({
          code: "custom",
          path: [index, "slug"],
          message: "Category slugs must be unique",
        });
      }
      seen.add(category.slug);
    });
  });

/** One validated source for category labels and badge colors. */
export const projectCategories: ProjectCategoryConfig[] =
  categoriesSchema.parse(data);

const categoryBySlug = new Map(
  projectCategories.map((category) => [category.slug, category]),
);

/** Return a configured category, safely ignoring missing or unknown slugs. */
export function getProjectCategory(
  slug: string | null | undefined,
): ProjectCategoryConfig | undefined {
  return slug ? categoryBySlug.get(slug) : undefined;
}

export type ProjectCategorySchemaContract = AssertContract<
  SameContract<z.output<typeof categorySchema>, ProjectCategoryConfig>
>;
