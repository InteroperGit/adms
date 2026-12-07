export type CardTitleSize = "small" | "medium" | "large";
export type CardGridColumns = 2 | 3;
export type CardHeadingLevel = 2 | 3 | 4;

export interface ServicePromoCardContent {
  title: string;
  headingLevel?: CardHeadingLevel;
  variant: "dark" | "light" | "accent" | "neutral";
  glow?: boolean;
  width?: 1 | 2 | 3;
  height?: 1 | 2 | 3;
  titleSize?: CardTitleSize;
  cardStyle?: "text" | "link";
  href?: string;
  description: string;
  actionLabel?: string;
  image?: string;
}
