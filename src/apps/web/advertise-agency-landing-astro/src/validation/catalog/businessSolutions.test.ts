import businessSolutionsFixture from "@site-data/contracts/businessSolutions.json";
// @vitest-environment node
// Boundary tests for business solution copy and attribution evidence.
import { expect, it } from "vitest";
import type { z } from "astro/zod";

import { expectContentContract } from "@tests/helpers/contentContract";
import { businessSolutionsSchema } from "@/validation/catalog/businessSolutions";

it("enforces the business-solutions root contract", () => {
  expectContentContract(businessSolutionsSchema, businessSolutionsFixture);
});

it("parses four versioned solution items and normalizes copy", () => {
  const value = businessSolutionsSchema.parse(businessSolutionsFixture);
  expect(value.items).toHaveLength(4);
  expect(value.items[0].summary).toEqual(["TEST_SUMMARY"]);
  expect(value.items[0].inquiry.href).toBe("/#order-inquiry");
});

it("accepts configured inquiry links and rejects unsafe links", () => {
  const source = structuredClone(businessSolutionsFixture);
  source.items[0].inquiry.href = "/contacts";
  expect(businessSolutionsSchema.safeParse(source).success).toBe(true);
  source.items[0].inquiry.href = "javascript:alert(1)";
  expect(businessSolutionsSchema.safeParse(source).success).toBe(false);
});

it("requires evidence for named attribution and media", () => {
  const source = structuredClone(businessSolutionsFixture) as z.input<
    typeof businessSolutionsSchema
  >;
  source.items[0].attribution.customerName = "Customer";
  source.items[0].attribution.evidence = null;
  expect(businessSolutionsSchema.safeParse(source).success).toBe(false);
  source.items[0].attribution.evidence = "Evidence";
  source.items[0].attribution.media = [
    {
      src: "/image.png",
      alt: "Image",
      width: 1,
      height: 1,
      source: "Source",
      rights: "Rights",
    },
  ];
  source.items[0].attribution.customerName = null;
  expect(businessSolutionsSchema.safeParse(source).success).toBe(false);
});

it("rejects wrong item counts, IDs and unsafe project links", () => {
  const source = structuredClone(businessSolutionsFixture) as z.input<
    typeof businessSolutionsSchema
  >;
  source.items.pop();
  expect(businessSolutionsSchema.safeParse(source).success).toBe(false);
  const invalid = structuredClone(businessSolutionsFixture) as z.input<
    typeof businessSolutionsSchema
  >;
  invalid.items[0].id = "Bad ID";
  invalid.items[0].attribution.href = "https://example.test/project";
  expect(businessSolutionsSchema.safeParse(invalid).success).toBe(false);
});
