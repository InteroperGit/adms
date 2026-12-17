import type { PublicationStatus } from "@/types/common/publicationStatus";
import type { ContentBlock } from "@/types/features/articles/contentBlocks";

/** A resolved article with metadata and ordered content blocks. */
export interface Article {
  title: string;
  description: string;
  status: PublicationStatus;
  /** Ordered article material, normalized from MDX or approved fallback. */
  content: ContentBlock[];
}
