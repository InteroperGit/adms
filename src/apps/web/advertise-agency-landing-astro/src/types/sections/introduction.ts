import type { Action } from "@/types/common/action";
import type { ServiceCatalogItem } from "@/types/features/services/serviceCatalog";

export interface IntroductionContent {
  heading: string;
  summary: string;
  location: string;
  copyApproved: boolean;
  action: Action;
  servicesAction: Action;
  cards: ServiceCatalogItem[];
}
