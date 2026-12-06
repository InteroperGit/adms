import { z } from "astro/zod";
import { date, text } from "@/validation/core/shared";

/** Editorial source, rights and optional paired approval metadata. */
export const provenance = z
  .object({
    source: text,
    rights: text.nullable().optional(),
    approvedBy: text.nullable().optional(),
    approvedAt: text.nullable().optional(),
  })
  .strict()
  .superRefine((value, context) => {
    const hasApprover = Boolean(value.approvedBy);
    const hasApprovalDate = Boolean(value.approvedAt);
    if (hasApprover !== hasApprovalDate) {
      context.addIssue({
        code: "custom",
        path: [hasApprover ? "approvedAt" : "approvedBy"],
        message: "Approval requires both approver and approval date",
      });
    }
    if (value.approvedAt && !date.safeParse(value.approvedAt).success) {
      context.addIssue({
        code: "custom",
        path: ["approvedAt"],
        message: "Approval date must be a real YYYY-MM-DD date",
      });
    }
  });
