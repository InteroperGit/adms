import type {
  CardTitleSize,
  ServicePromoCardOptions,
} from "@/types/features/services/servicePromoCard";

// Editorial copy and presentation belong to the services page.
export interface ServicesPageCard extends ServicePromoCardOptions {
  id: string;
  name: string;
  description: string;
  titleSize: CardTitleSize;
  wide: boolean;
  copyApproved: boolean;
}

export interface ServicesPageContent {
  heading: string;
  subtitle: string;
  introduction: string;
  empty: string;
  actionLabel: string;
  copyApproved: boolean;
  cards: ServicesPageCard[];
}
