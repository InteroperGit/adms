// Compile-only examples; this file is never executed.
import type * as Domain from "@/types/sections/faq";

export const value = {
  demoNotice: "TEST_DEMONOTICE",
  heading: "TEST_HEADING",
  subtitle: "TEST_SUBTITLE",
  inquiry: { label: "TEST_INQUIRYLABEL", href: "/#order-inquiry" },
  approval: {
    state: "draft",
    source: null,
    approvedBy: null,
  },
  items: [
    {
      id: "sample",
      question: "TEST_QUESTION",
      answer: "TEST_ANSWER",
      approval: {
        state: "draft",
        source: null,
        approvedBy: null,
      },
    },
  ],
} satisfies Domain.FaqContent;

export const FaqItem = value.items[0] satisfies Domain.FaqItem;
export const FaqApproval = value.approval satisfies Domain.FaqApproval;

export const invalid = {
  ...value,
  // @ts-expect-error inquiry.href must be a string.
  inquiry: { ...value.inquiry, href: 42 },
} satisfies Domain.FaqContent;

export const invalidApproval = {
  state: "approved",
  source: null,
  approvedBy: "Editor",
  // @ts-expect-error Approved FAQ entries require a source.
} satisfies Domain.FaqApproval;
