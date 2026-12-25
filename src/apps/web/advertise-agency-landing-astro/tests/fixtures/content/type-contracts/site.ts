// Compile-only examples; this file is never executed.
import type * as Domain from "@/types/site/site";

export const value = {
  mode: "production" as const,
  articleReveal: { effect: "fade", delayMs: 200 },
  outputCatalog: "output",
  titleTemplate: "{siteName} | {pageTitle}",
  actionRails: {
    callReminderInterval: 30,
    buttons: {},
  },
  imageGallery: {
    carouselThreshold: 6,
  },
  sitemap: {
    itemsPerGroup: 10,
  },
  title: "TEST_TITLE",
  description: "TEST_DESCRIPTION",
  articleDraftNotice: "TEST_ARTICLEDRAFTNOTICE",
  breadcrumbs: {
    home: { label: "Главная", href: "/" },
    projects: { label: "Projects", href: "/projects/" },
    services: { label: "Services", href: "/services/" },
  },
  logoText: "TEST_LOGOTEXT",
  company: {
    contacts: {
      phone: "TEST_PHONE",
      email: "test@example.com",
      address: "TEST_ADDRESS",
      workHours: "TEST_WORKHOURS",
      workHoursWeekend: "TEST_WORKHOURSWEEKEND",
    },
  },
  integrations: {
    yandexMap: {
      enabled: false,
      src: "https://example.test/test-asset",
    },
    yandexReviews: {
      enabled: false,
      organizationId: "1",
    },
  },
  menu: [
    {
      label: "Projects",
      href: "/projects/",
    },
    {
      label: "Inquiry",
      href: "/#order-inquiry",
    },
    {
      label: "Contacts",
      href: "/#contacts",
    },
  ],
  bottomMenu: [
    { label: "Services", href: "/#services", icon: "tools" },
    { label: "Projects", href: "/#projects", icon: "projects" },
    { label: "Reviews", href: "/reviews/", icon: "star" },
    { label: "Contacts", href: "/#contacts", icon: "location" },
  ],
  legal: [
    {
      label: "Privacy",
      href: "/privacy-policy",
    },
    {
      label: "Terms",
      href: "/terms-of-use",
    },
  ],
  footer: {
    description: "TEST_DESCRIPTION",
    copyright: "TEST_COPYRIGHT",
    servicesTitle: "TEST_SERVICESTITLE",
    agencyTitle: "TEST_AGENCYTITLE",
    contactsTitle: "TEST_CONTACTSTITLE",
    legalLabel: "TEST_LEGALLABEL",
    cookieSettingsLabel: "TEST_COOKIESETTINGSLABEL",
    sitemapLabel: "TEST_SITEMAPLABEL",
    socialsLabel: "TEST_SOCIALSLABEL",
    disclaimer: "TEST_DISCLAIMER",
    socials: {
      vk: { label: "VK", href: "https://example.test/vk/" },
      max: { label: "MAX", href: "https://example.test/max/" },
      telegram: { label: "Telegram", href: "https://example.test/telegram/" },
    },
  },
} satisfies Domain.SiteConfig;

export const MenuItem = value.menu[0] satisfies Domain.MenuItem;
export const LegalItem = value.legal[0] satisfies Domain.LegalItem;
export const YandexReviewsConfig = value.integrations
  .yandexReviews satisfies Domain.YandexReviewsConfig;

export const invalid = {
  ...value,
  integrations: {
    ...value.integrations,
    yandexMap: {
      ...value.integrations.yandexMap,
      // @ts-expect-error map enabled must retain its domain type.
      enabled: "yes",
    },
  },
} satisfies Domain.SiteConfig;

export const ContactSectionContent = {
  title: "Contacts",
  panelTitle: "Contact us",
  fallback: {
    src: "/favicon.svg",
    darkSrc: "/favicon.svg",
    alt: "Map",
    width: 1,
    height: 1,
  },
} satisfies Domain.ContactSectionContent;

export const invalidFallback = {
  ...ContactSectionContent,
  fallback: {
    ...ContactSectionContent.fallback,
    // @ts-expect-error Dark source must be a string when provided.
    darkSrc: 1,
  },
} satisfies Domain.ContactSectionContent;
