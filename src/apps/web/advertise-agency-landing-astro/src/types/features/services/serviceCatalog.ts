import type {
  CardAction,
  CardLayout,
  CardTitleSize,
  CardVariant,
} from "./serviceCard";

export interface ServiceCatalogItem {
  id: string;
  title: string;
  description: string;
  width: number;
  height: number;
  variant?: CardVariant;
  titleSize?: CardTitleSize;
  layout?: CardLayout;
  action?: CardAction;
  image?: string;
}
