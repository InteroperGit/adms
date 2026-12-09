// @vitest-environment node
import { expect, it } from "vitest";
import fixture from "@site-data/contracts/faq.json";
import { faqContentSchema, faqSchema } from "@/validation/sections/faq";

const { items, ...content } = fixture;
const approved = { state: "approved", source: "Source", approvedBy: "Name" };

it("normalizes answers and preserves order", () => {
  expect(faqSchema.parse(items)[0].answer).toBe(items[0].answer.join(" "));
});

it("validates the section independently", () => {
  expect(faqContentSchema.safeParse(content).success).toBe(true);
  expect(faqContentSchema.safeParse(fixture).success).toBe(false);
  expect(faqContentSchema.safeParse({ ...content, extra: true }).success).toBe(
    false,
  );
  expect(
    faqContentSchema.safeParse({ ...content, approval: approved }).success,
  ).toBe(true);
  expect(
    faqContentSchema.safeParse({
      ...content,
      approval: { ...approved, source: null },
    }).success,
  ).toBe(false);
  expect(
    faqContentSchema.safeParse({
      ...content,
      inquiry: { ...content.inquiry, href: "javascript:alert(1)" },
    }).success,
  ).toBe(false);
});

it("rejects invalid questions and approval evidence", () => {
  expect(faqSchema.safeParse([]).success).toBe(false);
  expect(faqSchema.safeParse([items[0], items[0]]).success).toBe(false);
  for (const fields of [
    { extra: true },
    { id: "Invalid ID" },
    { question: " " },
    { answer: [] },
    { answer: [" "] },
    { approval: { ...approved, approvedBy: null } },
  ]) {
    expect(faqSchema.safeParse([{ ...items[0], ...fields }]).success).toBe(
      false,
    );
  }
  expect(
    faqSchema.safeParse([{ ...items[0], approval: approved }]).success,
  ).toBe(true);
});
