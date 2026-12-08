import type { CatalogFocalPoint, CatalogImage } from "./catalogImage";
import type { ContentBlock } from "@/types/contentBlocks";
import type { CardTitleSize } from "@/types/sections/servicePromoCard";
import type { Action } from "@/types/common/action";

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
  cardActionLabel: string;
  copyApproved: boolean;
  presentation: Record<string, ServicePresentation>;
  items: Service[];
}

export interface ServicePresentation {
  width: 1 | 2 | 3 | 4;
  height: 1 | 2;
  variant: "dark" | "light" | "accent" | "neutral";
  titleSize?: CardTitleSize;
  cardStyle?: "text" | "link";
  action?: "filled";
  image?: string;
}
