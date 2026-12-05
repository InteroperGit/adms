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
  inquiry: { label: string; href: "/#order-inquiry" };
  approval: FaqApproval;
  items: FaqItem[];
}
