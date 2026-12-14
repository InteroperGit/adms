export type CardTitleSize = "small" | "medium" | "large";
export type CardGridColumns = 2 | 3;
export type CardHeadingLevel = 2 | 3 | 4;
export const CARD_VARIANTS = ["dark", "light", "accent", "neutral"] as const;
export type CardVariant = (typeof CARD_VARIANTS)[number];
export type CardLayout = "content-bottom" | "action-bottom" | "action-right";
export type CardActionStyle = "filled" | "ghost";

export interface ServiceCardOptions {
  variant?: CardVariant;
  layout?: CardLayout;
  actionStyle?: CardActionStyle;
  actionLabel?: string;
}

export interface ServiceCardProps extends ServiceCardOptions {
  headingLevel?: CardHeadingLevel;
  title: string;
  description: string;
  titleSize?: CardTitleSize;
  image?: string;
  tags?: { label: string; href?: string }[];
  action?: { label: string; href: string };
  actionName?: string;
  glow?: boolean;
}

export interface ServiceCardContent extends ServiceCardOptions {
  title: string;
  description: string;
  glow?: boolean;
  width?: 1 | 2 | 3;
  height?: 1 | 2 | 3;
  titleSize?: CardTitleSize;
  actionLabel?: string;
  image?: string;
  action?: { label: string; href: string };
}
