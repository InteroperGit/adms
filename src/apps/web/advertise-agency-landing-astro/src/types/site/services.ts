import type { ServiceCatalogItem } from "@/types/features/services/serviceCatalog";

// Editorial copy and presentation belong to the services page.
export interface ServicesPageCard extends ServiceCatalogItem {
  copyApproved: boolean;
}

export interface ServicesPageContent {
  heading: string;
  subtitle: string;
  introduction: string;
  empty: string;
  copyApproved: boolean;
  cards: ServicesPageCard[];
}
