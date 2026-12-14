import type {
  CardActionStyle,
  CardLayout,
  CardTitleSize,
  CardVariant,
} from "./servicePromoCard";

export interface ServiceCatalogCardConfig {
  width: number;
  height: number;
  variant?: CardVariant;
  titleSize?: CardTitleSize;
  layout?: CardLayout;
  actionStyle?: CardActionStyle;
  action?: { label: string; href: string };
  image?: string;
}

export interface ServiceCatalogItem extends ServiceCatalogCardConfig {
  id: string;
  title: string;
  description: string;
}
