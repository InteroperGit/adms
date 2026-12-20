// Compile-only examples; this file is never executed.
import type * as Domain from "@/types/catalog/projects";

export const value = {
  id: "synthetic-project-1",
  category: "sample",
  status: "published",
  title: "Sample",
  client: "Sample",
  description: "Synthetic project",
  article: {
    title: "Sample",
    description: "Synthetic project",
    status: "published",
    content: [
      {
        type: "paragraph",
        status: "published" as const,
        paragraphs: ["Synthetic copy"],
      },
    ],
  },
} satisfies Domain.Project;

export const category = "sample" satisfies Domain.ProjectCategory;
export const categoryConfig = {
  slug: category,
  label: "Fixture category",
  color: "#000000",
  textColor: "#ffffff",
} satisfies Domain.ProjectCategoryConfig;

import {
  getProjectCategory,
  projectCategories,
} from "@/content/features/catalog/projectCategories";
export const categories =
  projectCategories satisfies Domain.ProjectCategoryConfig[];
export const found = getProjectCategory(category) satisfies
  Domain.ProjectCategoryConfig | undefined;

export const unclassified = {
  ...value,
  category: null,
} satisfies Domain.Project;

export const invalid = {
  ...value,
  // @ts-expect-error status must retain its domain type.
  status: "archived",
} satisfies Domain.Project;

export const invalidAttribution = {
  ...value,
  // @ts-expect-error Project no longer defines this classifier.
  attribution: "generic",
} satisfies Domain.Project;

export const invalidEvidence = {
  ...value,
  // @ts-expect-error project-level evidence is no longer supported.
  evidence: null,
} satisfies Domain.Project;

export const invalidContent = {
  ...value,
  // @ts-expect-error Content belongs inside the required article.
  content: [],
} satisfies Domain.Project;

// @ts-expect-error A project must have a resolved article.
export const missingArticle: Domain.Project = {
  id: "synthetic-project-1",
  status: "draft",
  title: "Sample",
  client: "Sample",
  description: "Synthetic project",
};

export const numericId = {
  ...value,
  // @ts-expect-error Project IDs must be strings.
  id: 42,
} satisfies Domain.Project;
