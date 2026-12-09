// Compile-only examples; this file is never executed.
import type * as Domain from "@/types/catalog/pricing";

const combined: Domain.PricingContent & { items: Domain.PricingExample[] } = {
  demo: { notice: "TEST_DEMONOTICE", priceLabel: "TEST_DEMOPRICELABEL" },
  heading: "TEST_HEADING",
  introduction: "TEST_INTRODUCTION",
  copyApproved: false,
  approvalSource: null,
  costFactors: {
    heading: "TEST_HEADING",
    items: ["TEST_ITEMS"],
  },
  estimateGuidance: {
    heading: "TEST_HEADING",
    text: "TEST_TEXT",
    actionLabel: "TEST_ACTION_LABEL",
  },
  inquiry: { href: "/#order-inquiry", label: "TEST_INQUIRYLABEL" },
  items: [
    {
      id: "sample",
      title: "TEST_TITLE",
      description: "TEST_DESCRIPTION",
      dimensions: "TEST_DIMENSIONS",
      materials: ["TEST_MATERIALS"],
      includedWork: ["TEST_INCLUDEDWORK"],
      exclusions: ["TEST_EXCLUSIONS"],
      source: "TEST_SOURCE",
      price: {
        type: "exact",
        amount: 1000,
        currency: "RUB",
        context: "demo",
        asOf: null,
        conditions: "Synthetic estimate",
      },
      approval: {
        specifications: false,
        copy: false,
        price: false,
        reference: null,
        verifiedAt: null,
      },
      image: {
        src: "https://example.test/test-asset",
        alt: "TEST_ALT",
        width: 1,
        height: 1,
        source: "TEST_SOURCE",
        projectContext: "TEST_PROJECTCONTEXT",
        publicationPermission: "TEST_PUBLICATIONPERMISSION",
        approved: false,
        desktopFocalPoint: {
          x: 1,
          y: 1,
        },
        mobileFocalPoint: {
          x: 1,
          y: 1,
        },
      },
    },
  ],
};

export const { items, ...value } = combined;
value satisfies Domain.PricingContent;
items satisfies Domain.PricingExample[];

export const range = {
  type: "range",
  min: 100,
  max: 200,
} satisfies Domain.PricingAmount;
export const exact = {
  type: "exact",
  amount: 100,
} satisfies Domain.PricingAmount;
const missingBound = {
  type: "range" as const,
  min: 100,
};
// @ts-expect-error A range requires both bounds.
export const missingMaximum = missingBound satisfies Domain.PricingAmount;

export const PricingExample = items[0] satisfies Domain.PricingExample;
export const PricingPrice = items[0].price satisfies Domain.PricingPrice;
export const PricingAmount = items[0].price satisfies Domain.PricingAmount;
export const PricingApproval = items[0]
  .approval satisfies Domain.PricingApproval;

export const invalid = {
  ...value,
  // @ts-expect-error the obsolete per-content switch is not supported.
  demoMode: "yes",
} satisfies Domain.PricingContent;

export const alternateInquiry = {
  ...value,
  inquiry: { ...value.inquiry, href: "/contacts" },
} satisfies Domain.PricingContent;
