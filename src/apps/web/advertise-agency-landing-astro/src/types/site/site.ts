import type { ActionRailConfig } from "./actionRail";

export type SiteMode = "development" | "production";
export interface ArticleReveal {
  effect: "fade" | "slide-up" | "off";
  delayMs: number;
}

export interface MenuItem {
  label: string;
  href: string;
  icon?: string;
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
}
export interface YandexMapConfig {
  enabled: boolean;
  src: string;
}

export interface ContactSectionContent extends SectionContent {
  panelTitle: string;
  fallback: {
    src: string;
    darkSrc?: string;
    alt: string;
    width: number;
    height: number;
  };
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

export interface SitemapConfig {
  itemsPerGroup: number;
}

export interface IntegrationsConfig {
  yandexMap: YandexMapConfig;
  yandexReviews: YandexReviewsConfig;
}

export interface FooterConfig {
  description: string;
  copyright: string;
  servicesTitle: string;
  agencyTitle: string;
  contactsTitle: string;
  legalLabel: string;
  cookieSettingsLabel: string;
  sitemapLabel: string;
  socialsLabel: string;
  disclaimer: string;
  socials: Record<"vk" | "max" | "telegram", { label: string; href: string }>;
}

export interface SiteConfig {
  mode: SiteMode;
  articleReveal: ArticleReveal;
  outputCatalog: string;
  titleTemplate: string;
  actionRails: ActionRailConfig;
  imageGallery: ImageGalleryConfig;
  sitemap: SitemapConfig;
  title: string;
  description: string;
  articleDraftNotice: string;
  breadcrumbs: Record<string, { label: string; href: string }>;
  logoText: string;
  company: CompanyConfig;
  integrations: IntegrationsConfig;
  menu: MenuItem[];
  bottomMenu: MenuItem[];
  legal: LegalItem[];
  footer: FooterConfig;
}
