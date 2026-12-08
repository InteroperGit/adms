import type { Action } from "@/types/common/action";
/** Reusable answers remain drafts until the agency confirms their terms. */
export type FaqApproval =
  | { state: "draft"; source: string | null; approvedBy: string | null }
  | { state: "approved"; source: string; approvedBy: string };

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  approval: FaqApproval;
}

export interface FaqContent {
  demoNotice: string;
  heading: string;
  subtitle: string;
  inquiry: Action;
  approval: FaqApproval;
  items: FaqItem[];
}
