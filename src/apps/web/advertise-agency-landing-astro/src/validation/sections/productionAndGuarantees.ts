import { safeLink } from "@/validation/core/shared";
import { z } from "astro/zod";
// prettier-ignore
import type { ProductionAndGuaranteesContent, ProductionAndGuaranteesData } from
  '@/types/sections/productionAndGuarantees';
import { mediaSource, text, uniqueValues } from "@/validation/core/shared";
import type { AssertContract, SameContract } from "@/validation/core/shared";

const approval = z.enum(["draft", "approved"]);
const guaranteeIconPath = "/icons/guarantees/";
const guaranteeIcons = [
  `${guaranteeIconPath}agreement-details.svg`,
  `${guaranteeIconPath}result-check.svg`,
  `${guaranteeIconPath}clear-terms.svg`,
  `${guaranteeIconPath}aftercare.svg`,
  `${guaranteeIconPath}contract.svg`,
  `${guaranteeIconPath}warranty.svg`,
  `${guaranteeIconPath}design-approval.svg`,
  `${guaranteeIconPath}inquiry.svg`,
  `${guaranteeIconPath}installation.svg`,
  `${guaranteeIconPath}measurements.svg`,
  `${guaranteeIconPath}production.svg`,
] as const;
const item = z
  .object({
    id: text.regex(/^[a-z0-9-]+$/),
    title: text,
    description: text,
    evidence: text,
    approval,
  })
  .strict();

const photo = z
  .object({
    src: mediaSource,
    alt: text,
    caption: text,
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    source: text,
    rights: text,
    approval,
  })
  .strict();

const warranty = z
  .object({
    id: text.regex(/^[a-z0-9-]+$/),
    title: text,
    coverage: text,
    duration: text,
    starts: text,
    conditions: z.array(text).min(1),
    exclusions: z.array(text).min(1),
    claimRoute: text,
    sourceType: z.enum([
      "agency-workmanship",
      "manufacturer-component",
      "pending",
    ]),
    source: text,
    approval,
  })
  .strict()
  .superRefine((value, context) => {
    if (value.approval === "approved" && value.sourceType === "pending") {
      context.addIssue({
        code: "custom",
        path: ["sourceType"],
        message: "Approved warranty requires an identified source type",
      });
    }
  });

const maintenance = z
  .object({
    scope: z.array(text).min(1),
    customerResponsibilities: z.array(text).min(1),
    pricing: text,
    requestRoute: text,
    approval,
  })
  .strict();

export const productionAndGuaranteesContentSchema = z
  .object({
    demoNotice: text,
    heading: text,
    introduction: text,
    ariaLabel: text,
    guidance: z
      .object({
        ariaLabel: text,
        items: z
          .array(
            z
              .object({
                title: text,
                description: text,
                icon: z.enum(guaranteeIcons),
              })
              .strict(),
          )
          .min(1),
      })
      .strict(),
    productionOperations: z.object({ title: text }).strict(),
    materials: z.object({ title: text }).strict(),
    qualityChecks: z.object({ title: text }).strict(),
    warranty: z
      .object({
        title: text,
        coverage: text,
        duration: text,
        starts: text,
        conditions: text,
        exclusions: text,
      })
      .strict(),
    maintenance: z
      .object({
        title: text,
        customerResponsibilities: text,
      })
      .strict(),
    inquiry: z
      .object({
        label: text,
        href: safeLink,
      })
      .strict(),
  })
  .strict();

export const productionAndGuaranteesSchema = z
  .object({
    copyApproved: z.boolean(),
    approvalSource: text.nullable(),
    pendingInputs: z.array(text),
    productionOperations: z.array(item).min(1),
    materials: z.array(item).min(1),
    qualityChecks: z.array(item).min(1),
    photos: z.array(photo),
    warrantyTerms: z.array(warranty).min(1),
    maintenance,
  })
  .strict()
  .superRefine((value, context) => {
    uniqueValues(
      value.productionOperations,
      (entry) => entry.id,
      context,
      "id",
      ["productionOperations"],
    );
    uniqueValues(value.materials, (entry) => entry.id, context, "id", [
      "materials",
    ]);
    uniqueValues(value.qualityChecks, (entry) => entry.id, context, "id", [
      "qualityChecks",
    ]);
    uniqueValues(value.warrantyTerms, (entry) => entry.id, context, "id", [
      "warrantyTerms",
    ]);
    if (value.copyApproved && !value.approvalSource) {
      context.addIssue({
        code: "custom",
        path: ["approvalSource"],
        message: "Approved copy requires an evidence reference",
      });
    }
    if (!value.copyApproved && value.pendingInputs.length === 0) {
      context.addIssue({
        code: "custom",
        path: ["pendingInputs"],
        message: "Draft content requires pending agency inputs",
      });
    }
  });

export type ProductionAndGuaranteesSchemaContract = AssertContract<
  SameContract<
    z.output<typeof productionAndGuaranteesSchema>,
    ProductionAndGuaranteesData
  >
>;

export type ProductionAndGuaranteesContentSchemaContract = AssertContract<
  SameContract<
    z.output<typeof productionAndGuaranteesContentSchema>,
    ProductionAndGuaranteesContent
  >
>;
