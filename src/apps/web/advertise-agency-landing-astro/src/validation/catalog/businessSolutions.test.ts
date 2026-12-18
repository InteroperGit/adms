import businessSolutionsFixture from "@site-data/site/data/businessSolutions.json";
import businessSolutionsContentFixture from "@site-data/contracts/businessSolutionsContent.json";
// @vitest-environment node
// Boundary tests for business solution copy and attribution evidence.
import { expect, it } from "vitest";
import type { z } from "astro/zod";

import { expectContentContract } from "@tests/helpers/contentContract";
import {
  businessSolutionsContentSchema,
  businessSolutionsSchema,
} from "@/validation/catalog/businessSolutions";

it("enforces the business-solutions array contract", () => {
  expectContentContract(businessSolutionsSchema, businessSolutionsFixture);
});

it("requires only heading and introduction for section content", () => {
  expectContentContract(
    businessSolutionsContentSchema,
    businessSolutionsContentFixture,
  );
  expect(
    businessSolutionsContentSchema.safeParse(businessSolutionsFixture).success,
  ).toBe(false);
});

it("parses four versioned solution items and normalizes copy", () => {
  const value = businessSolutionsSchema.parse(businessSolutionsFixture);
  expect(value).toHaveLength(4);
  expect(value[0].summary).toEqual(["TEST_SUMMARY"]);
  expect(value[0].inquiry.href).toBe("/#order-inquiry");
});

it("accepts configured inquiry links and rejects unsafe links", () => {
  const source = structuredClone(businessSolutionsFixture);
  source[0].inquiry.href = "/contacts";
  expect(businessSolutionsSchema.safeParse(source).success).toBe(true);
  source[0].inquiry.href = "javascript:alert(1)";
  expect(businessSolutionsSchema.safeParse(source).success).toBe(false);
});

it("requires evidence for named attribution and media", () => {
  const source = structuredClone(businessSolutionsFixture) as z.input<
    typeof businessSolutionsSchema
  >;
  source[0].attribution.customerName = "Customer";
  source[0].attribution.evidence = null;
  expect(businessSolutionsSchema.safeParse(source).success).toBe(false);
  source[0].attribution.evidence = "Evidence";
  source[0].attribution.media = [
    {
      src: "/image.png",
      alt: "Image",
      width: 1,
      height: 1,
      source: "Source",
      rights: "Rights",
    },
  ];
  source[0].attribution.customerName = null;
  expect(businessSolutionsSchema.safeParse(source).success).toBe(false);
});

it("rejects wrong item counts, IDs and unsafe project links", () => {
  const source = structuredClone(businessSolutionsFixture) as z.input<
    typeof businessSolutionsSchema
  >;
  source.pop();
  expect(businessSolutionsSchema.safeParse(source).success).toBe(false);
  const invalid = structuredClone(businessSolutionsFixture) as z.input<
    typeof businessSolutionsSchema
  >;
  invalid[0].id = "Bad ID";
  invalid[0].attribution.href = "https://example.test/project";
  expect(businessSolutionsSchema.safeParse(invalid).success).toBe(false);
});

it("rejects duplicate IDs, extra item fields, and the old combined section", () => {
  const duplicate = structuredClone(businessSolutionsFixture);
  duplicate[1].id = duplicate[0].id;
  expect(businessSolutionsSchema.safeParse(duplicate).success).toBe(false);
  const extra = structuredClone(businessSolutionsFixture);
  expect(
    businessSolutionsSchema.safeParse([
      { ...extra[0], extra: true },
      ...extra.slice(1),
    ]).success,
  ).toBe(false);
  expect(
    businessSolutionsContentSchema.safeParse({
      ...businessSolutionsContentFixture,
      items: extra,
    }).success,
  ).toBe(false);
});

it("validates readable project attribution IDs and internal routes", () => {
  const source = structuredClone(businessSolutionsFixture) as z.input<
    typeof businessSolutionsSchema
  >;
  source[0].attribution.projectId = "sample-project";
  for (const href of [
    "/projects/sample-project",
    "/projects/sample-project/",
  ]) {
    source[0].attribution.href = href;
    expect(businessSolutionsSchema.safeParse(source).success).toBe(true);
  }
  for (const href of [
    "/projects/42",
    "/projects/page",
    "/projects/a/../b",
    "/projects/sample-project?q=x",
  ]) {
    source[0].attribution.href = href;
    expect(businessSolutionsSchema.safeParse(source).success).toBe(false);
  }
  source[0].attribution.href = null;
  source[0].attribution.projectId = "42";
  expect(businessSolutionsSchema.safeParse(source).success).toBe(false);
});
