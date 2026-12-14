import type * as Domain from "@/types/sections/introduction";

export const value = {
  heading: "TEST_HEADING",
  summary: "TEST_SUMMARY",
  location: "TEST_LOCATION",
  copyApproved: false,
  action: { label: "TEST_LABEL", href: "/#order-inquiry" },
  servicesAction: { href: "/#services", label: "TEST_SERVICES" },
  cards: [
    {
      id: "service",
      title: "Title",
      description: "Description",
      width: 1,
      height: 1,
      variant: "dark",
    },
  ],
} satisfies Domain.IntroductionContent;

export const invalid = {
  ...value,
  // @ts-expect-error cards must retain their domain type.
  cards: false,
} satisfies Domain.IntroductionContent;
