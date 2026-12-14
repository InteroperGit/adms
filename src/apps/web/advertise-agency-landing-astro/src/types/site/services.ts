import type {
  CardTitleSize,
  ServicePromoCardOptions,
} from "@/types/features/services/servicePromoCard";

// Editorial copy and presentation belong to the services page.
export interface ServicesPageCard extends ServicePromoCardOptions {
  id: string;
  title: string;
  description: string;
  image?: string;
  titleSize: CardTitleSize;
  width: number;
  height: number;
  action?: { label: string; href: string };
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
