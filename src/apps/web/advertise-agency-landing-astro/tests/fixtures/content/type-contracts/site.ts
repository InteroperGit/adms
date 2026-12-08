// Compile-only examples; this file is never executed.
import type * as Domain from "@/types/site/site";

export const value = {
  mode: "production" as const,
  articleReveal: { effect: "fade", delayMs: 200 },
  outputCatalog: "output",
  titleTemplate: "{siteName} | {pageTitle}",
  actionRails: {
    callReminderInterval: 30,
  },
  imageGallery: {
    carouselThreshold: 6,
  },
  title: "TEST_TITLE",
  description: "TEST_DESCRIPTION",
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
      fallback: {
        src: "/favicon.svg",
        alt: "TEST_ALT",
        width: 1,
        height: 1,
      },
    },
    yandexReviews: {
      enabled: false,
      organizationId: "1",
      placeholder: {
        src: { light: "/favicon.svg", dark: "/favicon.svg" },
        alt: "Synthetic review placeholder",
        width: 760,
        height: 700,
      },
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
