export type CardTitleSize = "small" | "medium" | "large";
export type CardHeadingLevel = 2 | 3 | 4;
export const CARD_VARIANTS = ["dark", "light", "accent", "neutral"] as const;
export type CardVariant = (typeof CARD_VARIANTS)[number];
export type CardLayout = "content-bottom" | "action-bottom" | "action-right";
export type CardActionStyle = "filled" | "ghost";

export interface CardAction {
  label: string;
  href: string;
  ariaLabel?: string;
  style?: CardActionStyle;
}

export interface CardTag {
  label: string;
  href?: string;
}

export interface ServiceCardProps {
  variant?: CardVariant;
  layout?: CardLayout;
  headingLevel?: CardHeadingLevel;
  title: string;
  description: string;
  titleSize?: CardTitleSize;
  image?: string;
  tags?: CardTag[];
  action?: CardAction;
  glow?: boolean;
}

export interface ServiceCardConfig {
  id: string;
  width: number;
  height: number;
  image?: string;
  variant?: CardVariant;
  titleSize?: CardTitleSize;
  layout?: CardLayout;
  action?: CardAction;
}

export interface ServiceCatalogItem extends ServiceCardConfig {
  title: string;
  description: string;
}
