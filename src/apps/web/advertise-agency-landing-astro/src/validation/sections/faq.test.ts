// @vitest-environment node
// Boundary tests for FAQ copy and approval rules.
import { expect, it } from "vitest";
import type { z } from "astro/zod";
import fixture from "../../../tests/fixtures/content/unitContracts.json";
import { expectContentContract } from "../../../tests/helpers/contentContract";
import { faqSchema } from "@/validation/sections/faq";

it("enforces the FAQ root contract", () => {
  expectContentContract(faqSchema, fixture.faq);
});

it("parses and joins the versioned FAQ fixture", () => {
  const value = faqSchema.parse(fixture.faq);
  expect(value.items[0].answer).toBe("TEST_ANSWER");
});

it("requires evidence for approved FAQ content", () => {
  const source = structuredClone(fixture.faq) as z.input<typeof faqSchema>;
  source.approval = {
    state: "approved" as const,
    source: null,
    approvedBy: null,
  };
  expect(faqSchema.safeParse(source).success).toBe(false);
});

it("accepts approved FAQ content with complete evidence", () => {
  const source = structuredClone(fixture.faq) as z.input<typeof faqSchema>;
  const approval = {
    state: "approved" as const,
    source: "Source",
    approvedBy: "Name",
  };
  source.approval = approval;
  source.items[0].approval = approval;
  expect(faqSchema.safeParse(source).success).toBe(true);
});

it("rejects duplicate IDs, empty lists and unknown keys", () => {
  const source = structuredClone(fixture.faq);
  source.items.push({ ...source.items[0] });
  expect(faqSchema.safeParse(source).success).toBe(false);
  expect(faqSchema.safeParse({ ...fixture.faq, items: [] }).success).toBe(
    false,
  );
  expect(faqSchema.safeParse({ ...fixture.faq, extra: true }).success).toBe(
    false,
  );
});

it.each([
  { extra: true },
  { id: "Invalid ID" },
  { question: " " },
  { answer: [] },
  { answer: [" "] },
  {
    approval: { state: "approved", source: null, approvedBy: null },
  },
])("rejects invalid FAQ item fields: %j", (fields) => {
  const source = structuredClone(fixture.faq);
  const item = { ...source.items[0], ...fields };
  expect(faqSchema.safeParse({ ...source, items: [item] }).success).toBe(false);
});

it("keeps FAQ inquiry links on the local inquiry section", () => {
  expect(
    faqSchema.safeParse({
      ...fixture.faq,
      inquiry: { ...fixture.faq.inquiry, href: "https://example.invalid/" },
    }).success,
  ).toBe(false);
});

it("rejects unknown inquiry fields", () => {
  expect(
    faqSchema.safeParse({
      ...fixture.faq,
      inquiry: { ...fixture.faq.inquiry, extra: true },
    }).success,
  ).toBe(false);
});
