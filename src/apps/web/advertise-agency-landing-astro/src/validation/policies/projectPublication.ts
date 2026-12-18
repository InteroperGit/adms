import type { SiteMode } from "@/types/site/site";
import type { Project, ProjectCategory } from "@/types/catalog/projects";
import type { ProjectCategoryConfig } from "@/types/catalog/projects";
import { hasDemoBlocks } from "./blockPublication";

/** Page status alone cannot promote a visible demo block into a real case. */
export function isProjectPublished(project: Project): boolean {
  return (
    project.status === "published" && !hasDemoBlocks(project.article.content)
  );
}

/** Development includes drafts; production exposes published projects only. */
export function getVisibleProjects(
  records: Project[],
  mode: SiteMode = "production",
): Project[] {
  return records.filter(
    (project) => mode === "development" || project.status === "published",
  );
}

/** Only indexable published projects enter the route map. */
export function getPublishedProjectPaths(records: Project[]): string[] {
  return records
    .filter(isProjectPublished)
    .map((project) => `/projects/${project.id}/`);
}

export function getAvailableProjectCategories(
  records: Project[],
  categories: ProjectCategoryConfig[],
) {
  const used = new Set<ProjectCategory>(
    records.flatMap((project) => (project.category ? [project.category] : [])),
  );
  return categories.filter(({ slug }) => used.has(slug));
}
