import type {
  CardGridColumns,
  ServicePromoCardContent,
} from "./servicePromoCard";

export interface IntroductionContent {
  heading: string;
  summary: string;
  location: string;
  copyApproved: boolean;
  action: { label: string; href: "/#order-inquiry" };
  servicesAction: { href: string; label: string };
  cardColumns: CardGridColumns;
  cards: ServicePromoCardContent[];
}
