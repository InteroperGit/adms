// Build the shared publication inputs consumed by article routes and blocks.
import type { Project } from "@/types/catalog/projects";
import type { Service } from "@/types/catalog/services";
import type { PublicationStatus } from "@/types/common/publicationStatus";
import type { ArticleContext } from "@/validation/forms/articleContext";
import { isProjectPagePublished } from "@/validation/policies/projectPublication";
import { isServicePagePublished } from "@/validation/policies/servicePublication";

export interface ArticlePageViewModel {
  articleStatus: PublicationStatus;
  noindex: boolean;
  context: ArticleContext;
}

function createViewModel(
  articleStatus: PublicationStatus,
  context: ArticleContext,
): ArticlePageViewModel {
  return {
    articleStatus,
    noindex: articleStatus === "draft",
    context,
  };
}

export function createProjectPageViewModel(
  project: Project,
): ArticlePageViewModel {
  const published = isProjectPagePublished(project);
  return createViewModel(project.article.status, {
    id: project.id,
    category: project.category,
    published,
  });
}

export function createServicePageViewModel(
  service: Service,
): ArticlePageViewModel {
  const published = isServicePagePublished(service);
  return createViewModel(service.article.status, {
    id: service.id,
    published,
  });
}
