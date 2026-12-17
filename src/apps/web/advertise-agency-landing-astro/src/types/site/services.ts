import type { PublicationStatus } from "@/types/common/publicationStatus";
import type { ServiceCardConfig } from "@/types/features/services/serviceCard";

export interface ServicesPageContent {
  heading: string;
  subtitle: string;
  introduction: string;
  empty: string;
  status: PublicationStatus;
  cards: ServiceCardConfig[];
}
