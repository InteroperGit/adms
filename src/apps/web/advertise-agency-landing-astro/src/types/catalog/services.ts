import type { ContentBlock } from "@/types/contentBlocks";
import type { Action } from "@/types/common/action";
import type { ServiceCatalogItem } from "@/types/features/services/serviceCatalog";

export interface Service {
  id: string;
  name: string;
  description: string;
  status: "draft" | "published";
  href?: string;
  article: {
    title: string;
    description: string;
    status: "draft" | "published";
    /** Ordered article material, normalized from MDX or approved fallback. */
    content: ContentBlock[];
  };
}

export interface ServicesContent {
  demoNotice: string;
  heading: string;
  introduction: string;
  action: Action;
  cards: ServiceCatalogItem[];
  items: Service[];
}
