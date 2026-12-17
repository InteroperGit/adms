import type { Article } from "@/types/features/articles/article";
import type { Action } from "@/types/common/action";
import type { ServiceCardConfig } from "@/types/features/services/serviceCard";

export interface Service {
  id: string;
  name: string;
  description: string;
  status: "draft" | "published";
  href?: string;
  article: Article;
}

export interface ServicesContent {
  demoNotice: string;
  heading: string;
  introduction: string;
  action: Action;
  cards: ServiceCardConfig[];
  items: Service[];
}
