import type {
  CardActionStyle,
  CardLayout,
  CardStyle,
  CardTitleSize,
  CardVariant,
} from "./servicePromoCard";

export interface ServiceCatalogCardConfig {
  width: number;
  height: number;
  variant?: CardVariant;
  titleSize?: CardTitleSize;
  cardStyle?: CardStyle;
  layout?: CardLayout;
  actionStyle?: CardActionStyle;
  action?: { label: string; href: string };
  image?: string;
}

export interface ServiceCatalogItem extends ServiceCatalogCardConfig {
  id: string;
  title: string;
  description: string;
  href?: string;
}
