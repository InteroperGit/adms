export type CardTitleSize = "small" | "medium" | "large";
export type CardGridColumns = 2 | 3;
export type CardHeadingLevel = 2 | 3 | 4;
export type CardVariant = "dark" | "light" | "accent" | "neutral";
export type CardStyle = "text" | "link";
export type CardLayout = "content-bottom" | "action-bottom" | "action-right";
export type CardActionStyle = "filled" | "ghost";

export interface ServicePromoCardOptions {
  variant?: CardVariant;
  cardStyle?: CardStyle;
  layout?: CardLayout;
  actionStyle?: CardActionStyle;
  actionLabel?: string;
}

export interface ServicePromoCardProps extends ServicePromoCardOptions {
  headingLevel?: CardHeadingLevel;
  title: string;
  description: string;
  titleSize?: CardTitleSize;
  href?: string;
  image?: string;
  tags?: { label: string; href?: string }[];
  action?: { label: string; href: string };
  glow?: boolean;
}

export interface ServicePromoCardContent extends ServicePromoCardOptions {
  title: string;
  description: string;
  glow?: boolean;
  width?: 1 | 2 | 3;
  height?: 1 | 2 | 3;
  titleSize?: CardTitleSize;
  href?: string;
  actionLabel?: string;
  image?: string;
}
