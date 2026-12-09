import { safeLink } from "@/validation/core/shared";
import { z } from "astro/zod";
import type { FaqApproval, FaqContent, FaqItem } from "@/types/sections/faq";
import { text, uniqueValues } from "@/validation/core/shared";
import type { AssertContract, SameContract } from "@/validation/core/shared";

const approval = z
  .object({
    state: z.enum(["draft", "approved"]),
    source: text.nullable(),
    approvedBy: text.nullable(),
  })
  .strict()
  .superRefine((value, context) => {
    if (value.state !== "approved") {
      return;
    }
    for (const field of ["source", "approvedBy"] as const) {
      if (!value[field]) {
        context.addIssue({
          code: "custom",
          path: [field],
          message: "Approved FAQ copy requires a source and an approver",
        });
      }
    }
  })
  .transform((value) => {
    const { state } = value;
    if (state === "draft") {
      return { ...value, state };
    }
    // The refinement guarantees string evidence in the approved branch.
    return {
      ...value,
      state,
      source: value.source as string,
      approvedBy: value.approvedBy as string,
    };
  });

const item = z
  .object({
    id: text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    question: text,
    // Source lines keep JSON readable; consumers receive complete answer text.
    answer: z
      .array(text)
      .min(1)
      .transform((lines) => lines.join(" ")),
    approval,
  })
  .strict();

export const faqSchema = z
  .array(item)
  .min(1)
  .superRefine((items, context) => {
    uniqueValues(items, (entry) => entry.id, context, "id");
  });

export const faqContentSchema = z
  .object({
    demoNotice: text,
    heading: text,
    subtitle: text,
    inquiry: z.object({ label: text, href: safeLink }).strict(),
    approval,
  })
  .strict();

export type FaqSchemaContract = AssertContract<
  SameContract<z.output<typeof faqSchema>, FaqItem[]>
>;
export type FaqContentSchemaContract = AssertContract<
  SameContract<z.output<typeof faqContentSchema>, FaqContent>
>;

export type FaqApprovalSchemaContract = AssertContract<
  SameContract<z.output<typeof approval>, FaqApproval>
>;

export type FaqItemSchemaContract = AssertContract<
  SameContract<z.output<typeof item>, FaqItem>
>;

export type FaqInquirySchemaContract = AssertContract<
  SameContract<
    z.output<typeof faqContentSchema>["inquiry"],
    FaqContent["inquiry"]
  >
>;
