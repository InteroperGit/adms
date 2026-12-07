// Compile-only examples; this file is never executed.
import type * as Domain from "@/types/sections/orderingProcess";

export const value = {
  demoNotice: "TEST_DEMONOTICE",
  heading: "TEST_HEADING",
  introduction: "TEST_INTRODUCTION",
  action: { href: "/test", label: "TEST_ACTION_LABEL" },
  copyApproved: false,
  approvalSource: null,
  pendingInputs: ["TEST_PENDINGINPUTS"],
  steps: [
    {
      id: "step-0",
      icon: "/icons/guarantees/production.svg",
      numberIcon: "/icons/ordering-process/step-01.svg",
      title: "TEST_TITLE",
      description: "TEST_DESCRIPTION",
      customerProvides: ["TEST_CUSTOMERPROVIDES"],
      agencyHandles: ["TEST_AGENCYHANDLES"],
    },
    {
      id: "step-1",
      icon: "/icons/guarantees/production.svg",
      numberIcon: "/icons/ordering-process/step-01.svg",
      title: "TEST_TITLE",
      description: "TEST_DESCRIPTION",
      customerProvides: ["TEST_CUSTOMERPROVIDES"],
      agencyHandles: ["TEST_AGENCYHANDLES"],
    },
    {
      id: "step-2",
      icon: "/icons/guarantees/production.svg",
      numberIcon: "/icons/ordering-process/step-01.svg",
      title: "TEST_TITLE",
      description: "TEST_DESCRIPTION",
      customerProvides: ["TEST_CUSTOMERPROVIDES"],
      agencyHandles: ["TEST_AGENCYHANDLES"],
    },
    {
      id: "step-3",
      icon: "/icons/guarantees/production.svg",
      numberIcon: "/icons/ordering-process/step-01.svg",
      title: "TEST_TITLE",
      description: "TEST_DESCRIPTION",
      customerProvides: ["TEST_CUSTOMERPROVIDES"],
      agencyHandles: ["TEST_AGENCYHANDLES"],
    },
    {
      id: "step-4",
      icon: "/icons/guarantees/production.svg",
      numberIcon: "/icons/ordering-process/step-01.svg",
      title: "TEST_TITLE",
      description: "TEST_DESCRIPTION",
      customerProvides: ["TEST_CUSTOMERPROVIDES"],
      agencyHandles: ["TEST_AGENCYHANDLES"],
    },
  ],
} satisfies Domain.OrderingProcessContent;

export const OrderingProcessStep = value
  .steps[0] satisfies Domain.OrderingProcessStep;

export const invalid = {
  ...value,
  // @ts-expect-error copyApproved must retain its domain type.
  copyApproved: "yes",
} satisfies Domain.OrderingProcessContent;
