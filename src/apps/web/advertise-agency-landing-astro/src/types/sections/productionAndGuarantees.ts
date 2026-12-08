import type { Action } from "@/types/common/action";
/** Draft-safe content for production evidence, warranties and maintenance. */
export type ProductionApproval = "draft" | "approved";
export type ProductionGuidanceIcon =
  | "/icons/guarantees/agreement-details.svg"
  | "/icons/guarantees/result-check.svg"
  | "/icons/guarantees/clear-terms.svg"
  | "/icons/guarantees/aftercare.svg"
  | "/icons/guarantees/contract.svg"
  | "/icons/guarantees/warranty.svg"
  | "/icons/guarantees/design-approval.svg"
  | "/icons/guarantees/inquiry.svg"
  | "/icons/guarantees/installation.svg"
  | "/icons/guarantees/measurements.svg"
  | "/icons/guarantees/production.svg";

export interface ProductionPhoto {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  source: string;
  rights: string;
  approval: ProductionApproval;
}

export interface ProductionItem {
  id: string;
  title: string;
  description: string;
  evidence: string;
  approval: ProductionApproval;
}

export interface WarrantyTerm {
  id: string;
  title: string;
  coverage: string;
  duration: string;
  starts: string;
  conditions: string[];
  exclusions: string[];
  claimRoute: string;
  sourceType: "agency-workmanship" | "manufacturer-component" | "pending";
  source: string;
  approval: ProductionApproval;
}

export interface MaintenanceContent {
  scope: string[];
  customerResponsibilities: string[];
  pricing: string;
  requestRoute: string;
  approval: ProductionApproval;
}

export interface ProductionAndGuaranteesContent {
  demoNotice: string;
  heading: string;
  introduction: string;
  ariaLabel: string;
  guidance: {
    ariaLabel: string;
    items: {
      title: string;
      description: string;
      icon: ProductionGuidanceIcon;
    }[];
  };
  productionOperations: { title: string };
  materials: { title: string };
  qualityChecks: { title: string };
  warranty: {
    title: string;
    coverage: string;
    duration: string;
    starts: string;
    conditions: string;
    exclusions: string;
  };
  maintenance: { title: string; customerResponsibilities: string };
  inquiry: Action;
}

export interface ProductionAndGuaranteesData {
  copyApproved: boolean;
  approvalSource: string | null;
  pendingInputs: string[];
  productionOperations: ProductionItem[];
  materials: ProductionItem[];
  qualityChecks: ProductionItem[];
  photos: ProductionPhoto[];
  warrantyTerms: WarrantyTerm[];
  maintenance: MaintenanceContent;
}
