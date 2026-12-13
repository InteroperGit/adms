import type { CatalogFocalPoint, CatalogImage } from "./catalogImage";
import type { ContentBlock } from "@/types/contentBlocks";
import type { Action } from "@/types/common/action";
import type { ServiceCatalogCardConfig } from "@/types/features/services/serviceCatalog";

export type ServiceFocalPoint = CatalogFocalPoint;
export type ServiceImage = CatalogImage;

export interface Service {
  id: string;
  name: string;
  description: string;
  claimSource: string;
  confirmed: boolean;
  copyApproved: boolean;
  image: CatalogImage | null;
  href?: string;
  article: {
    title: string;
    description: string;
    approved: boolean;
    /** Ordered article material, normalized from MDX or approved fallback. */
    content: ContentBlock[];
  };
}

export interface ServicesContent {
  demoNotice: string;
  heading: string;
  introduction: string;
  action: Action;
  copyApproved: boolean;
  presentation: Record<string, ServiceCatalogCardConfig>;
  items: Service[];
}
