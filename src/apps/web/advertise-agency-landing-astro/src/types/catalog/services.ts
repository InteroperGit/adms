import type { PublicationStatus } from "@/types/common/publicationStatus";
import type { Article } from "@/types/features/articles/article";
import type { Action } from "@/types/common/action";
import type { ServiceCardConfig } from "@/types/features/services/serviceCard";

export interface Service {
  id: string;
  name: string;
  description: string;
  status: PublicationStatus;
  href?: string;
  article: Article;
}

export interface ServicesContent {
  heading: string;
  introduction: string;
  action: Action;
  cards: ServiceCardConfig[];
  items: Service[];
}
