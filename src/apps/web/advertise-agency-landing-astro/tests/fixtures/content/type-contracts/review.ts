// Compile-only examples; this file is never executed.
import type * as Domain from "@/types/sections/review";

export const value = {
  id: 1,
  name: "TEST_NAME",
  position: "TEST_POSITION",
  company: "TEST_COMPANY",
  text: "TEST_TEXT",
  avatar: "/review.png",
  avatarAlt: "TEST_AVATARALT",
  avatarWidth: 1,
  avatarHeight: 1,
} satisfies Domain.Review;

export const invalid = {
  ...value,
  // @ts-expect-error id must retain its domain type.
  id: "1",
} satisfies Domain.Review;

export const content = {
  section: {
    title: "TEST_TITLE",
    subtitle: "TEST_SUBTITLE",
    action: { label: "TEST_LABEL", href: "https://example.test/reviews/" },
  },
  page: {
    title: "TEST_TITLE",
    subtitle: "TEST_PAGE_SUBTITLE",
    description: "TEST_DESCRIPTION",
  },
  pageLinkLabel: "TEST_LABEL",
  placeholder: {
    src: { light: "/light.svg", dark: "/dark.svg" },
    alt: "TEST_ALT",
    width: 1,
    height: 1,
  },
} satisfies Domain.ReviewsContent;

export const invalidContent = {
  ...content,
  // @ts-expect-error Page metadata must retain string fields.
  page: { ...content.page, title: 1 },
} satisfies Domain.ReviewsContent;
