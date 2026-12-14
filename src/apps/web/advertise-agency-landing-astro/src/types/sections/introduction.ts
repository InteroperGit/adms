import type { Action } from "@/types/common/action";
import type {
  CardGridColumns,
  ServiceCardContent,
} from "@/types/features/services/serviceCard";

export interface IntroductionContent {
  heading: string;
  summary: string;
  location: string;
  copyApproved: boolean;
  action: Action;
  servicesAction: Action;
  cardColumns: CardGridColumns;
  cards: ServiceCardContent[];
}
