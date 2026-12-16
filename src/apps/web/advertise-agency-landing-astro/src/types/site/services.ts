import type { ServiceCardConfig } from "@/types/features/services/serviceCard";

export interface ServicesPageContent {
  heading: string;
  subtitle: string;
  introduction: string;
  empty: string;
  status: "draft" | "published";
  cards: ServiceCardConfig[];
}
