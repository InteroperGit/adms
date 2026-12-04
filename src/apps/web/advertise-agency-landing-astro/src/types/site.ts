import type { ActionRailConfig } from "./actionRail";

export type SiteMode = "development" | "production";
export interface ArticleReveal {
  effect: "fade" | "slide-up" | "off";
  delayMs: number;
}

export interface MenuItem {
  label: string;
  href: string;
  icon?: "users" | "tools" | "projects" | "star" | "location";
}

export interface LegalItem {
  label: string;
  href: string;
}

export interface SectionContent {
  title: string;
  subtitle?: string;
}

export interface YandexReviewsConfig {
  enabled: boolean;
  organizationId: string;
  placeholder: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}
export interface YandexMapConfig {
  enabled: boolean;
  src: string;
  fallback: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface ContactSectionContent extends SectionContent {
  panelTitle: string;
}

export interface ContactConfig {
  phone: string;
  email: string;
  address: string;
  workHours: string;
  workHoursWeekend: string;
}

export interface CompanyConfig {
  contacts: ContactConfig;
}

export interface ImageGalleryConfig {
  carouselThreshold: number;
}

export interface IntegrationsConfig {
  yandexMap: YandexMapConfig;
  yandexReviews: YandexReviewsConfig;
}

export interface FooterConfig {
  description: string;
  copyright: string;
}

export interface HomeContent {
  sections: HomeSection[];
}

export interface HomeMetadata {
  sections: HomeSection[];
}

export type HomeSectionId =
  | "offers"
  | "introduction"
  | "about"
  | "services"
  | "projects"
  | "pricing"
  | "orderingProcess"
  | "productionAndGuarantees"
  | "reviews"
  | "faq"
  | "businessSolutions"
  | "contacts"
  | "orderInquiry";

export interface HomeSection {
  id: HomeSectionId;
  enabled: boolean;
  transition: HomeSectionTransition;
  surface: HomeSectionSurface;
}

export type HomeSectionTransition = "crest" | "wave" | "diagonal" | "none";

export type HomeSectionSurface = "light" | "soft";

export interface SiteConfig {
  mode: SiteMode;
  articleReveal: ArticleReveal;
  outputCatalog: string;
  titleTemplate: string;
  actionRails: ActionRailConfig;
  imageGallery: ImageGalleryConfig;
  title: string;
  description: string;
  logoText: string;
  company: CompanyConfig;
  integrations: IntegrationsConfig;
  menu: MenuItem[];
  legal: LegalItem[];
  footer: FooterConfig;
}
