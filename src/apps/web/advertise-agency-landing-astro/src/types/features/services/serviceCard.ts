export type CardTitleSize = "small" | "medium" | "large";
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

/** Display data accepted by a standalone service card. */
export interface ServiceCardProps {
  /** Theme surface and foreground colors; defaults to `dark`. */
  variant?: CardVariant;
  /** Placement of the text and action; defaults to `content-bottom`. */
  layout?: CardLayout;
  /** Visible service name displayed as the card title. */
  title: string;
  /** Visible summary displayed below the title. */
  description: string;
  /** Title typography; defaults to `medium`, or `small` in a catalog. */
  titleSize?: CardTitleSize;
  /** URL of decorative artwork; omitted from the accessibility tree. */
  image?: string;
  /** Optional independent link shown inside the card. */
  action?: CardAction;
}

/** Authored card settings linked to a service before its text is resolved. */
export interface ServiceCardConfig {
  /** ID of the service supplying the card title and description. */
  id: string;
  /** Number of desktop catalog grid columns occupied by the card. */
  width: number;
  /** Number of desktop catalog grid rows occupied by the card. */
  height: number;
  /** URL of decorative artwork; omitted from the accessibility tree. */
  image?: string;
  /** Theme surface and foreground colors; defaults to `dark`. */
  variant?: CardVariant;
  /** Title typography; defaults to `small` when rendered in a catalog. */
  titleSize?: CardTitleSize;
  /** Placement of the text and action; defaults to `content-bottom`. */
  layout?: CardLayout;
  /** Optional independent link shown inside the card. */
  action?: CardAction;
}

/** Catalog-ready configuration combined with text from the linked service. */
export interface ServiceCatalogItem extends ServiceCardConfig {
  /** Service name used as the visible card title. */
  title: string;
  /** Service summary shown below the title. */
  description: string;
}
