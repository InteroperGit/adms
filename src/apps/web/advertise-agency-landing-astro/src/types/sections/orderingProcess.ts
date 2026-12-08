import type { Action } from "@/types/common/action";
/** A single stage in the customer's path from inquiry to installation. */
export interface OrderingProcessStep {
  id: string;
  icon: string;
  numberIcon: string;
  title: string;
  description: string;
  customerProvides: string[];
  agencyHandles: string[];
}

export interface OrderingProcessContent {
  demoNotice: string;
  heading: string;
  introduction: string;
  action: Action;
  copyApproved: boolean;
  approvalSource: string | null;
  pendingInputs: string[];
  steps: OrderingProcessStep[];
}
