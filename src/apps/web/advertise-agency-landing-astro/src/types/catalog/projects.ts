import type { Article } from "@/types/features/articles/article";
import type { PublicationStatus } from "@/types/common/publicationStatus";

export type ProjectCategory = string;

export interface ProjectCategoryConfig {
  slug: ProjectCategory;
  label: string;
  color: string;
  textColor: string;
}

/**
 * Catalog metadata plus the resolved article for a project.
 * Article material is available through `article.content`.
 */
export interface Project {
  /** Stable explicit identifier, independent of mutable project details. */
  id: string;
  category?: ProjectCategory | null;
  status: PublicationStatus;
  title: string;
  client: string;
  /** ISO calendar date for the project milestone, when known. */
  date?: string;
  description: string;
  article: Article;
}
