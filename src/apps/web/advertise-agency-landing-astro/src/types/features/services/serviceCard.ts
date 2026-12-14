export type CardTitleSize = "small" | "medium" | "large";
export type CardHeadingLevel = 2 | 3 | 4;
export const CARD_VARIANTS = ["dark", "light", "accent", "neutral"] as const;
export type CardVariant = (typeof CARD_VARIANTS)[number];
export type CardLayout = "content-bottom" | "action-bottom" | "action-right";
export type CardActionStyle = "filled" | "ghost";

export interface ServiceCardOptions {
  variant?: CardVariant;
  layout?: CardLayout;
  actionStyle?: CardActionStyle;
}

export interface ServiceCardProps extends ServiceCardOptions {
  headingLevel?: CardHeadingLevel;
  title: string;
  description: string;
  titleSize?: CardTitleSize;
  image?: string;
  tags?: { label: string; href?: string }[];
  action?: { label: string; href: string; ariaLabel?: string };
  glow?: boolean;
}
