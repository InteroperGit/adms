import type { Action } from "@/types/common/action";
import type {
  CardGridColumns,
  ServicePromoCardContent,
} from "@/types/features/services/servicePromoCard";

export interface IntroductionContent {
  heading: string;
  summary: string;
  location: string;
  copyApproved: boolean;
  action: Action;
  servicesAction: Action;
  cardColumns: CardGridColumns;
  cards: ServicePromoCardContent[];
}
