import {
  type Project,
  type ProjectCategory,
} from "../../types/catalog/project";
import type { ProjectCategoryConfig } from "../../types/catalog/project";
import { hasDemoBlocks } from "./blockPublication";

/** Page status alone cannot promote a visible demo block into a real case. */
export function isProjectPublished(project: Project): boolean {
  return project.status === "published" && !hasDemoBlocks(project.content);
}

/** Validated published cases and labelled demos share public destinations. */
export function getVisibleProjects(records: Project[]): Project[] {
  return records.filter((project) => project.status !== "draft");
}

/** Demos remain directly accessible but never enter the indexable route map. */
export function getPublishedProjectPaths(records: Project[]): string[] {
  return records
    .filter(isProjectPublished)
    .map((project) => `/projects/${project.id}/`);
}

/**
 * Return only registry categories represented by classified public projects.
 * Unclassified projects remain in the all-projects collection and are not
 * silently assigned to the fallback category.
 */
export function getAvailableProjectCategories(
  records: Project[],
  categories: ProjectCategoryConfig[],
) {
  const used = new Set<ProjectCategory>(
    records.flatMap((project) => (project.category ? [project.category] : [])),
  );
  return categories.filter(({ slug }) => used.has(slug));
}
