// @vitest-environment node
// Boundary tests for the introduction content contract.
import { expect, it } from "vitest";
import fixture from "../../../tests/fixtures/content/unitContracts.json";
import { expectContentContract } from "../../../tests/helpers/contentContract";
import { introductionSchema } from "@/validation/sections/introduction";

it("enforces the introduction root contract", () => {
  expectContentContract(introductionSchema, fixture.introduction);
});

it("parses the versioned introduction fixture", () => {
  expect(introductionSchema.parse(fixture.introduction).heading).toBe(
    "TEST_HEADING",
  );
});

it.each([
  ["Plain heading", true],
  ["Before <b>accent</b> after", true],
  ["<b> </b>", false],
  ["<b class='x'>accent</b>", false],
  ["<b>accent", false],
  ["<b><b>nested</b></b>", false],
  ["<i>other</i>", false],
  ["<b>one</b><b>two</b>", true],
])("validates heading markup: %s", (heading, valid) => {
  expect(
    introductionSchema.safeParse({ ...fixture.introduction, heading }).success,
  ).toBe(valid);
});

it("rejects invalid action and unknown keys", () => {
  expect(
    introductionSchema.safeParse({
      ...fixture.introduction,
      action: { label: "Go", href: "/bad" },
    }).success,
  ).toBe(false);
  expect(
    introductionSchema.safeParse({
      ...fixture.introduction,
      extra: true,
    }).success,
  ).toBe(false);
});

it("checks grid dimensions and rejects cards wider than the grid", () => {
  const cards = fixture.introduction.cards;
  expect(
    introductionSchema.safeParse({
      ...fixture.introduction,
      cardColumns: 3,
      cards: [{ ...cards[0], width: 3, height: 3 }],
    }).success,
  ).toBe(true);
  const result = introductionSchema.safeParse({
    ...fixture.introduction,
    cardColumns: 2,
    cards: [{ ...cards[0], width: 3 }],
  });
  expect(result.success).toBe(false);
  if (!result.success) {
    expect(result.error.issues).toContainEqual(
      expect.objectContaining({ path: ["cards", 0, "width"] }),
    );
  }
  expect(
    introductionSchema.safeParse({
      ...fixture.introduction,
      cards: [{ ...cards[0], height: 4 }],
    }).success,
  ).toBe(false);
});

it("rejects unsafe card image URLs", () => {
  const cards = structuredClone(fixture.introduction.cards);
  expect(
    introductionSchema.safeParse({
      ...fixture.introduction,
      cards: [{ ...cards[0], image: "javascript:x" }, ...cards.slice(1)],
    }).success,
  ).toBe(false);
});

it.each(["dark", "light", "accent", "neutral", "other"])(
  "validates card variant %s",
  (variant) => {
    const cards = fixture.introduction.cards;
    expect(
      introductionSchema.safeParse({
        ...fixture.introduction,
        cards: [{ ...cards[0], variant }, ...cards.slice(1)],
      }).success,
    ).toBe(variant !== "other");
  },
);

it.each([
  [undefined, true],
  ["", true],
  ["/#order-inquiry", true],
  ["javascript:alert(1)", false],
  ["//example.com", false],
])("validates card link %s", (href, valid) => {
  const cards = fixture.introduction.cards;
  expect(
    introductionSchema.safeParse({
      ...fixture.introduction,
      cards: [{ ...cards[0], href }, ...cards.slice(1)],
    }).success,
  ).toBe(valid);
});

it.each([
  [undefined, true],
  ["small", true],
  ["medium", true],
  ["large", true],
  ["extra-large", false],
])("validates card title size %s", (titleSize, valid) => {
  const cards = fixture.introduction.cards;
  expect(
    introductionSchema.safeParse({
      ...fixture.introduction,
      cards: [{ ...cards[0], titleSize }, ...cards.slice(1)],
    }).success,
  ).toBe(valid);
});

it.each([undefined, "", "  ", "Go"])(
  "accepts optional card action label %s",
  (actionLabel) => {
    const cards = fixture.introduction.cards;
    expect(
      introductionSchema.safeParse({
        ...fixture.introduction,
        cards: [{ ...cards[0], actionLabel }, ...cards.slice(1)],
      }).success,
    ).toBe(true);
  },
);
