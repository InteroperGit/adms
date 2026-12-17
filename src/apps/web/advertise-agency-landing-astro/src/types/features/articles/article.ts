import type { ContentBlock } from "@/types/features/articles/contentBlocks";

/** A resolved article with metadata and ordered content blocks. */
export interface Article {
  title: string;
  description: string;
  status: "draft" | "published";
  /** Ordered article material, normalized from MDX or approved fallback. */
  content: ContentBlock[];
}
