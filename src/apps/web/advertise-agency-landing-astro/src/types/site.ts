import type { ActionRailConfig } from "./actionRail";

export type SiteMode = "setup" | "live";

export interface MenuItem {
  label: string;
  href: string;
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

export interface HomeContent {
  sections: HomeSection[];
}

export interface HomeMetadata { sections: HomeSection[] }

export type HomeSectionId =
  | "offers" | "introduction" | "about" | "services" | "projects"
  | "pricing" | "orderingProcess" | "productionAndGuarantees"
  | "reviews" | "faq" | "businessSolutions" | "contacts" | "orderInquiry";

export interface HomeSection { id: HomeSectionId; enabled: boolean }

export interface SiteConfig {
  mode: SiteMode;
  outputCatalog: string;
  actionRails: ActionRailConfig;
  title: string;
  description: string;
  logoText: string;
  company: CompanyConfig;
  integrations: {
    yandexMap: YandexMapConfig;
    yandexReviews: YandexReviewsConfig;
  };
  menu: MenuItem[];
  legal: LegalItem[];
  footer: {
    description: string;
    copyright: string;
  };
}
