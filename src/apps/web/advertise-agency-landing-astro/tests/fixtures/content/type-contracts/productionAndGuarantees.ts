// Compile-only examples; this file is never executed.
import type * as Domain from "@/types/sections/productionAndGuarantees";

export const value = {
  copyApproved: false,
  approvalSource: null,
  pendingInputs: ["TEST_PENDINGINPUTS"],
  productionOperations: [
    {
      id: "sample",
      title: "TEST_TITLE",
      description: "TEST_DESCRIPTION",
      evidence: "TEST_EVIDENCE",
      approval: "draft",
    },
  ],
  materials: [
    {
      id: "sample",
      title: "TEST_TITLE",
      description: "TEST_DESCRIPTION",
      evidence: "TEST_EVIDENCE",
      approval: "draft",
    },
  ],
  qualityChecks: [
    {
      id: "sample",
      title: "TEST_TITLE",
      description: "TEST_DESCRIPTION",
      evidence: "TEST_EVIDENCE",
      approval: "draft",
    },
  ],
  photos: [],
  warrantyTerms: [
    {
      id: "sample",
      title: "TEST_TITLE",
      coverage: "TEST_COVERAGE",
      duration: "TEST_DURATION",
      starts: "TEST_STARTS",
      conditions: ["TEST_CONDITIONS"],
      exclusions: ["TEST_EXCLUSIONS"],
      claimRoute: "TEST_CLAIMROUTE",
      sourceType: "pending",
      source: "TEST_SOURCE",
      approval: "draft",
    },
  ],
  maintenance: {
    scope: ["TEST_SCOPE"],
    customerResponsibilities: ["TEST_CUSTOMERRESPONSIBILITIES"],
    pricing: "TEST_PRICING",
    requestRoute: "TEST_REQUESTROUTE",
    approval: "draft",
  },
} satisfies Domain.ProductionAndGuaranteesData;

export const ProductionApproval = value.maintenance
  .approval satisfies Domain.ProductionApproval;
export const ProductionGuidanceIcon =
  "/icons/guarantees/production.svg" satisfies Domain.ProductionGuidanceIcon;
export const ProductionPhoto = {
  src: "/fixture.svg",
  alt: "Fixture workshop",
  caption: "Synthetic photo",
  width: 1,
  height: 1,
  source: "Fixture owner",
  rights: "Fixture permission",
  approval: "draft",
} satisfies Domain.ProductionPhoto;
export const ProductionItem = value
  .productionOperations[0] satisfies Domain.ProductionItem;
export const WarrantyTerm = value
  .warrantyTerms[0] satisfies Domain.WarrantyTerm;
export const MaintenanceContent =
  value.maintenance satisfies Domain.MaintenanceContent;

export const content = {
  demoNotice: "TEST_DEMONOTICE",
  heading: "TEST_HEADING",
  introduction: "TEST_INTRODUCTION",
  ariaLabel: "TEST_ARIALABEL",
  guidance: {
    ariaLabel: "TEST_LABEL",
    items: [
      {
        title: "TEST_TITLE",
        description: "TEST_DESCRIPTION",
        icon: "/icons/guarantees/production.svg",
      },
    ],
  },
  productionOperations: { title: "TEST_TITLE" },
  materials: { title: "TEST_TITLE" },
  qualityChecks: { title: "TEST_TITLE" },
  warranty: {
    title: "TEST_TITLE",
    coverage: "TEST_COVERAGE",
    duration: "TEST_DURATION",
    starts: "TEST_STARTS",
    conditions: "TEST_CONDITIONS",
    exclusions: "TEST_EXCLUSIONS",
  },
  maintenance: { title: "TEST_TITLE", customerResponsibilities: "TEST_LABEL" },
  inquiry: { label: "TEST_LABEL", href: "/#order-inquiry" },
} satisfies Domain.ProductionAndGuaranteesContent;

export const invalid = {
  ...content,
  // @ts-expect-error inquiry href must retain its domain type.
  inquiry: { label: "TEST_LABEL", href: "/wrong" },
} satisfies Domain.ProductionAndGuaranteesContent;
