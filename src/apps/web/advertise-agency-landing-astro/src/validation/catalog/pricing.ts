import { safeLink } from "@/validation/core/shared";
import type { SiteMode } from "@/types/site/site";
import { z } from "astro/zod";
import type { PricingContent, PricingExample } from "@/types/catalog/pricing";
import { date, text, uniqueValues } from "@/validation/core/shared";
import { serviceImageSchema } from "@/validation/catalog/serviceImage";
import { projectIdSchema } from "@/validation/catalog/projects";
import type { AssertContract, SameContract } from "@/validation/core/shared";

const PRICING_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PROJECT_ROUTE_PATTERN = /^\/projects\/([^/]+)$/;
const TRAILING_SLASH_PATTERN = /\/$/;

const priceContext = {
  currency: z.literal("RUB"),
  context: z.enum(["demo", "current", "historical"]),
  asOf: date.nullable(),
  conditions: text,
};

const price = z
  .discriminatedUnion("type", [
    z
      .object({
        ...priceContext,
        type: z.literal("exact"),
        amount: z.number().positive(),
      })
      .strict(),
    z
      .object({
        ...priceContext,
        type: z.literal("range"),
        min: z.number().positive(),
        max: z.number().positive(),
      })
      .strict(),
  ])
  .superRefine((value, context) => {
    if (value.type === "range" && value.max <= value.min) {
      context.addIssue({
        code: "custom",
        path: ["max"],
        message: "Range maximum must exceed minimum; use exact if equal",
      });
    }
    if (value.context !== "demo" && !value.asOf) {
      context.addIssue({
        code: "custom",
        path: ["asOf"],
        message: "Current and historical prices require a reference date",
      });
    }
  });

const approval = z
  .object({
    specifications: z.boolean(),
    copy: z.boolean(),
    price: z.boolean(),
    reference: text.nullable(),
    verifiedAt: date.nullable(),
  })
  .strict()
  .superRefine((value, context) => {
    if (!(value.specifications || value.copy || value.price)) {
      return;
    }
    for (const field of ["reference", "verifiedAt"] as const) {
      if (!value[field]) {
        context.addIssue({
          code: "custom",
          path: [field],
          message: "Approval requires an evidence reference and review date",
        });
      }
    }
  });

const example = z
  .object({
    id: text.regex(PRICING_ID_PATTERN, "Use a stable slug"),
    title: text,
    description: text,
    dimensions: text,
    materials: z.array(text).min(1),
    includedWork: z.array(text).min(1),
    exclusions: z.array(text).min(1),
    source: text,
    price,
    approval,
    image: serviceImageSchema.nullable(),
    href: text
      .refine((value) => {
        const match = PROJECT_ROUTE_PATTERN.exec(value);
        return Boolean(match && projectIdSchema.safeParse(match[1]).success);
      }, "Must be an existing /projects/id route without query or fragment")
      .optional(),
  })
  .strict()
  .superRefine((value, context) => {
    if (value.price.context !== "demo") {
      return;
    }
    if (value.href) {
      context.addIssue({
        code: "custom",
        path: ["href"],
        message: "Fictional examples must not link to real project records",
      });
    }
    if (
      value.approval.specifications ||
      value.approval.copy ||
      value.approval.price ||
      value.image?.approved
    ) {
      context.addIssue({
        code: "custom",
        path: ["approval"],
        message: "Demo examples must retain false agency approval flags",
      });
    }
  });

export const pricingSchema = z
  .object({
    demo: z.object({ notice: text, priceLabel: text }).strict(),
    heading: text,
    introduction: text,
    copyApproved: z.boolean(),
    approvalSource: text.nullable(),
    costFactors: z
      .object({
        heading: text,
        items: z.array(text).min(1),
      })
      .strict(),
    estimateGuidance: z
      .object({ heading: text, text, actionLabel: text })
      .strict(),
    inquiry: z.object({ href: safeLink, label: text }).strict(),
  })
  .strict()
  .superRefine((content, context) => {
    if (content.copyApproved && !content.approvalSource) {
      context.addIssue({
        code: "custom",
        path: ["approvalSource"],
        message: "Approved section copy requires an evidence reference",
      });
    }
  });

/** Callers supply generated, approved agency project destinations. */
export function createPricingExamplesSchema(
  projectPaths: readonly string[],
  mode: SiteMode = "production",
) {
  return z.array(example).superRefine((items, context) => {
    uniqueValues(items, (item) => item.id, context, "id", []);
    items.forEach((item, index) => {
      const report = (field: string, message: string) =>
        context.addIssue({
          code: "custom",
          path: [index, field],
          message,
        });
      const normalizedHref = item.href?.replace(TRAILING_SLASH_PATTERN, "");
      const validPaths = projectPaths.map((path) =>
        path.replace(TRAILING_SLASH_PATTERN, ""),
      );
      if (normalizedHref && !validPaths.includes(normalizedHref)) {
        report("href", "Requires a generated approved agency project route");
      }
      if (mode === "development" && item.price.context === "demo") {
        if (!item.image) {
          report("image", "Visible demo examples require a local test image");
        } else if (!item.image.src.startsWith("/src/assets/")) {
          report("image", "Demo images must use local /src/assets/ originals");
        }
      }
    });
  });
}

export const pricingExamplesSchema = createPricingExamplesSchema([]);

export type PricingExamplesSchemaContract = AssertContract<
  SameContract<z.output<typeof pricingExamplesSchema>, PricingExample[]>
>;

export type PricingSchemaContract = AssertContract<
  SameContract<z.output<typeof pricingSchema>, PricingContent>
>;
export type PricingExampleSchemaContract = AssertContract<
  SameContract<z.output<typeof example>, PricingExample>
>;
