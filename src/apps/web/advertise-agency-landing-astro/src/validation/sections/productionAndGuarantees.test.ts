import productionAndGuaranteesFixture from "@site-data/contracts/productionAndGuarantees.json"; // @vitest-environment node
// Production claims and warranties retain independent evidence constraints.
import { expect, it } from "vitest";

import { expectContentContract } from "@tests/helpers/contentContract";
import {
  productionAndGuaranteesContentSchema,
  productionAndGuaranteesSchema,
} from "@/validation/sections/productionAndGuarantees";
import content from "@site-data/site/content/sections/productionAndGuarantees.json";

const source = productionAndGuaranteesFixture;
const schema = productionAndGuaranteesSchema;

it("validates the configured inquiry destination", () => {
  const input = structuredClone(content);
  input.inquiry.href = "/contacts";
  expect(productionAndGuaranteesContentSchema.safeParse(input).success).toBe(
    true,
  );
  input.inquiry.href = "javascript:alert(1)";
  expect(productionAndGuaranteesContentSchema.safeParse(input).success).toBe(
    false,
  );
});

it("accepts each guarantee icon and rejects unsupported paths", () => {
  const names = [
    "agreement-details",
    "result-check",
    "clear-terms",
    "aftercare",
    "contract",
    "warranty",
  ];
  const item = content.guidance.items[0];
  const withIcon = (icon: string) => ({
    ...content,
    guidance: { ...content.guidance, items: [{ ...item, icon }] },
  });
  for (const name of names) {
    expect(
      productionAndGuaranteesContentSchema.safeParse(
        withIcon(`/icons/guarantees/${name}.svg`),
      ).success,
    ).toBe(true);
  }
  expect(
    productionAndGuaranteesContentSchema.safeParse(
      withIcon("/icons/guarantees/unknown.svg"),
    ).success,
  ).toBe(false);
});

it("enforces the production root contract", () => {
  expectContentContract(schema, source);
});

it("accepts draft and fully approved section settings", () => {
  expect(schema.parse(source)).toEqual(source);
  expect(
    schema.safeParse({
      ...source,
      copyApproved: true,
      approvalSource: "Evidence",
      pendingInputs: [],
    }).success,
  ).toBe(true);
});

it.each([{ copyApproved: true }, { pendingInputs: [] }])(
  "rejects inconsistent section state %j",
  (change) => {
    expect(schema.safeParse({ ...source, ...change }).success).toBe(false);
  },
);

it("requires identified warranty sources for approvals", () => {
  const warranty = source.warrantyTerms[0];
  expect(
    schema.safeParse({
      ...source,
      warrantyTerms: [{ ...warranty, approval: "approved" }],
    }).success,
  ).toBe(false);
  for (const sourceType of ["agency-workmanship", "manufacturer-component"]) {
    expect(
      schema.safeParse({
        ...source,
        warrantyTerms: [{ ...warranty, approval: "approved", sourceType }],
      }).success,
    ).toBe(true);
  }
});

it.each([
  "productionOperations",
  "materials",
  "qualityChecks",
  "warrantyTerms",
] as const)("rejects empty and duplicate %s entries", (field) => {
  expect(schema.safeParse({ ...source, [field]: [] }).success).toBe(false);
  const entry = source[field][0];
  const result = schema.safeParse({ ...source, [field]: [entry, entry] });
  expect(result.success).toBe(false);
  if (!result.success) {
    expect(result.error.issues).toContainEqual(
      expect.objectContaining({ path: [field, 1, "id"] }),
    );
  }
});

it("validates photo evidence, safe media, dimensions and strict keys", () => {
  const photo = {
    src: "/photo.png",
    alt: "Photo",
    caption: "Workshop",
    width: 1,
    height: 1,
    source: "Agency",
    rights: "Permission",
    approval: "approved",
  };
  expect(schema.safeParse({ ...source, photos: [photo] }).success).toBe(true);
  for (const change of [
    { src: "javascript:alert(1)" },
    { width: 0 },
    { rights: "" },
    { approval: "unknown" },
    { extra: true },
  ]) {
    expect(
      schema.safeParse({
        ...source,
        photos: [{ ...photo, ...change }],
      }).success,
    ).toBe(false);
  }
  expect(schema.safeParse({ ...source, extra: true }).success).toBe(false);
});
