import type { SiteMode } from "@/types/site/site";
import type { Project, ProjectCategory } from "@/types/catalog/projects";
import type { ProjectCategoryConfig } from "@/types/catalog/projects";

export function isProjectPublished(project: Project): boolean {
  return project.status === "published";
}

export function isProjectArticlePublished(project: Project): boolean {
  return project.article.status === "published";
}

export function isProjectPagePublished(project: Project): boolean {
  return isProjectPublished(project) && isProjectArticlePublished(project);
}

/** Development includes drafts; production exposes published projects only. */
export function getVisibleProjects(
  records: Project[],
  mode: SiteMode = "production",
): Project[] {
  return records.filter(
    (project) => mode === "development" || isProjectPagePublished(project),
  );
}

/** Only indexable published projects enter the route map. */
export function getPublishedProjectPaths(records: Project[]): string[] {
  return getVisibleProjects(records, "production").map(
    (project) => `/projects/${project.id}/`,
  );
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
