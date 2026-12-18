// @vitest-environment node
// Prices require calendar dates, evidence and approved project destinations.
import { expect, it } from "vitest";
import pricingFixture from "@site-data/contracts/pricing.json";
import { expectContentContract } from "@tests/helpers/contentContract";
import {
  createPricingExamplesSchema,
  pricingSchema,
} from "@/validation/catalog/pricing";

const { items, ...source } = pricingFixture;
const item = items[0];
const schema = createPricingExamplesSchema(["/projects/synthetic-project-1"]);
const withItem = (change: object) => [{ ...item, ...change }];

it("enforces the pricing root contract", () => {
  expectContentContract(pricingSchema, source);
  expect(pricingSchema.safeParse({ ...source, items }).success).toBe(false);
  expect(pricingSchema.safeParse({ ...source, demoMode: true }).success).toBe(
    false,
  );
});

it("requires complete demo copy and rejects unknown demo fields", () => {
  for (const demo of [
    { ...source.demo, notice: "" },
    { ...source.demo, priceLabel: "" },
    { ...source.demo, extra: true },
  ]) {
    expect(pricingSchema.safeParse({ ...source, demo }).success).toBe(false);
  }
});

it("requires a nonempty estimate action label", () => {
  expect(
    pricingSchema.safeParse({
      ...source,
      estimateGuidance: { ...source.estimateGuidance, actionLabel: "" },
    }).success,
  ).toBe(false);
});

it("accepts safe inquiry links and rejects unsafe or unknown fields", () => {
  for (const href of ["/contacts", "https://example.com/form"]) {
    expect(
      pricingSchema.safeParse({
        ...source,
        inquiry: { ...source.inquiry, href },
      }).success,
    ).toBe(true);
  }
  for (const inquiry of [
    { ...source.inquiry, href: "javascript:alert(1)" },
    { ...source.inquiry, href: "//example.invalid/" },
    { ...source.inquiry, href: "/bad path" },
    { ...source.inquiry, extra: true },
  ]) {
    expect(pricingSchema.safeParse({ ...source, inquiry }).success).toBe(false);
  }
});

it("accepts exact, range and empty catalogs", () => {
  expect(pricingSchema.parse(source)).toEqual(source);
  expect(schema.safeParse([]).success).toBe(true);
  expect(
    schema.safeParse(
      withItem({
        price: {
          type: "range",
          min: 1,
          max: 2,
          currency: "RUB",
          context: "current",
          asOf: "2024-02-29",
          conditions: "Estimate",
        },
        href: "/projects/synthetic-project-1",
      }),
    ).success,
  ).toBe(true);
});

it.each(["2025-02-29", "2026-02-30", "2026-13-01", "not-a-date"])(
  "rejects invalid reference date %s",
  (asOf) => {
    expect(
      schema.safeParse(
        withItem({
          price: { ...item.price, asOf },
        }),
      ).success,
    ).toBe(false);
  },
);

it("rejects missing dates, nonpositive prices and reversed ranges", () => {
  for (const price of [
    { ...item.price, context: "current" },
    { ...item.price, context: "historical" },
    { ...item.price, amount: 0 },
    { ...item.price, type: "range", min: 2, max: 2, amount: undefined },
    { ...item.price, type: "range", min: 3, max: 2, amount: undefined },
  ]) {
    expect(schema.safeParse(withItem({ price })).success).toBe(false);
  }
});

it("requires evidence and review dates for every approval flag", () => {
  for (const field of ["copy", "specifications", "price"]) {
    expect(
      schema.safeParse(
        withItem({
          approval: { ...item.approval, [field]: true },
        }),
      ).success,
    ).toBe(false);
  }
  expect(
    schema.safeParse(
      withItem({
        price: { ...item.price, context: "historical", asOf: "2026-10-01" },
        approval: {
          ...item.approval,
          copy: true,
          reference: "Evidence",
          verifiedAt: "2026-10-01",
        },
      }),
    ).success,
  ).toBe(true);
});

it("rejects demo approvals and links independently", () => {
  for (const change of [
    { href: "/projects/synthetic-project-1" },
    { image: { ...item.image, approved: true } },
    {
      approval: {
        ...item.approval,
        copy: true,
        reference: "Evidence",
        verifiedAt: "2026-10-01",
      },
    },
  ]) {
    expect(schema.safeParse(withItem(change)).success).toBe(false);
  }
});

it("requires local originals for visible demos", () => {
  const setup = createPricingExamplesSchema(
    ["/projects/synthetic-project-1"],
    "development",
  );
  for (const image of [null, item.image]) {
    expect(setup.safeParse(withItem({ image })).success).toBe(false);
    expect(schema.safeParse(withItem({ image })).success).toBe(true);
  }
  expect(
    setup.safeParse(
      withItem({ image: { ...item.image, src: "/src/assets/demo.png" } }),
    ).success,
  ).toBe(true);
});

it("checks approval, uniqueness, project paths and image geometry", () => {
  expect(
    pricingSchema.safeParse({ ...source, copyApproved: true }).success,
  ).toBe(false);
  expect(
    pricingSchema.safeParse({
      ...source,
      copyApproved: true,
      approvalSource: "Evidence",
    }).success,
  ).toBe(true);
  const duplicate = schema.safeParse([item, item]);
  expect(duplicate.success).toBe(false);
  if (!duplicate.success) {
    expect(duplicate.error.issues).toContainEqual(
      expect.objectContaining({ path: [1, "id"] }),
    );
  }
  for (const href of [
    "/projects/42",
    "/projects/page",
    "/projects/synthetic-project-999",
    "/projects/synthetic-project-0",
    "/projects/synthetic-project-1?q=x",
  ]) {
    expect(
      schema.safeParse(
        withItem({
          href,
          price: { ...item.price, context: "current", asOf: "2026-10-01" },
        }),
      ).success,
    ).toBe(false);
  }
  for (const change of [
    { width: 0 },
    { mobileFocalPoint: { x: -1, y: 101 } },
    { src: "javascript:alert(1)" },
    { extra: true },
  ]) {
    expect(
      schema.safeParse(
        withItem({
          image: { ...item.image, ...change },
        }),
      ).success,
    ).toBe(false);
  }
});
