// Compile-only examples; this file is never executed.
import type * as Domain from "@/types/site";

export const value = {
  mode: "live",
  outputCatalog: "output",
  title: "TEST_TITLE",
  description: "TEST_DESCRIPTION",
  logoText: "TEST_LOGOTEXT",
  phone: "TEST_PHONE",
  email: "test@example.com",
  address: "TEST_ADDRESS",
  workHours: "TEST_WORKHOURS",
  workHoursWeekend: "TEST_WORKHOURSWEEKEND",
  mapEnabled: false,
  mapFallback: {
    src: "/favicon.svg",
    alt: "TEST_ALT",
    width: 1,
    height: 1,
  },
  mapSrc: "https://example.test/test-asset",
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
  sections: {
    about: {
      title: "TEST_TITLE",
    },
    projects: {
      title: "TEST_TITLE",
      subtitle: "TEST_SUBTITLE",
    },
    reviews: {
      title: "TEST_TITLE",
      subtitle: "TEST_SUBTITLE",
    },
    contacts: {
      panelTitle: "TEST_PANELTITLE",
      title: "TEST_TITLE",
      subtitle: "TEST_SUBTITLE",
    },
  },
  yandexReviews: {
    enabled: false,
    organizationId: "1",
    reviewsUrl: "https://example.test/reviews",
    placeholder: {
      src: "/favicon.svg",
      alt: "Synthetic review placeholder",
      width: 760,
      height: 700,
    },
  },
} satisfies Domain.SiteConfig;

export const MenuItem = value.menu[0] satisfies Domain.MenuItem;
export const LegalItem = value.legal[0] satisfies Domain.LegalItem;
export const SectionContent = value.sections
  .about satisfies Domain.SectionContent;
export const YandexReviewsConfig =
  value.yandexReviews satisfies Domain.YandexReviewsConfig;

export const invalid = {
  ...value,
  // @ts-expect-error mapEnabled must retain its domain type.
  mapEnabled: "yes",
} satisfies Domain.SiteConfig;
