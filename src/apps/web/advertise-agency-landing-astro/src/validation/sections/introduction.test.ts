// @vitest-environment node
// Boundary tests for the introduction content contract.
import { expect, it } from "vitest";
import introductionFixture from "@site-data/contracts/introduction.json";
import { expectContentContract } from "@tests/helpers/contentContract";
import { introductionSchema } from "@/validation/sections/introduction";

const card = {
  title: "Service",
  variant: "dark",
  description: "Service description",
};

it("accepts minimal and configured introduction cards", () => {
  for (const value of [
    { title: card.title, description: card.description },
    card,
    {
      ...card,
      image: "/service.png",
      width: 2,
      height: 2,
      layout: "action-right",
      actionStyle: "filled",
    },
  ]) {
    expect(
      introductionSchema.parse({ ...introductionFixture, cards: [value] })
        .cards,
    ).toEqual([value]);
  }
});

it.each([
  { title: " " },
  { variant: "unknown" },
  { href: "javascript:alert(1)" },
  { image: "//external.test/image.png" },
  { headingLevel: 2 },
  { layout: "invalid" },
  { actionStyle: "invalid" },
  { extra: true },
])("rejects invalid introduction card data %j", (change) => {
  expect(
    introductionSchema.safeParse({
      ...introductionFixture,
      cards: [{ ...card, ...change }],
    }).success,
  ).toBe(false);
});

it("enforces the introduction root contract", () => {
  expectContentContract(introductionSchema, introductionFixture);
});

it("parses the versioned introduction fixture", () => {
  expect(introductionSchema.parse(introductionFixture).heading).toBe(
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
    introductionSchema.safeParse({ ...introductionFixture, heading }).success,
  ).toBe(valid);
});

it("rejects invalid action and unknown keys", () => {
  expect(
    introductionSchema.safeParse({
      ...introductionFixture,
      action: { label: "Go", href: "javascript:alert(1)" },
    }).success,
  ).toBe(false);
  expect(
    introductionSchema.safeParse({
      ...introductionFixture,
      extra: true,
    }).success,
  ).toBe(false);
});

it("checks grid dimensions and rejects cards wider than the grid", () => {
  const cards = introductionFixture.cards;
  expect(
    introductionSchema.safeParse({
      ...introductionFixture,
      cardColumns: 3,
      cards: [{ ...cards[0], width: 3, height: 3 }],
    }).success,
  ).toBe(true);
  const result = introductionSchema.safeParse({
    ...introductionFixture,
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
      ...introductionFixture,
      cards: [{ ...cards[0], height: 4 }],
    }).success,
  ).toBe(false);
});

it("rejects unsafe card image URLs", () => {
  const cards = structuredClone(introductionFixture.cards);
  expect(
    introductionSchema.safeParse({
      ...introductionFixture,
      cards: [{ ...cards[0], image: "javascript:x" }, ...cards.slice(1)],
    }).success,
  ).toBe(false);
});

it.each(["dark", "light", "accent", "neutral", "other"])(
  "validates card variant %s",
  (variant) => {
    const cards = introductionFixture.cards;
    expect(
      introductionSchema.safeParse({
        ...introductionFixture,
        cards: [{ ...cards[0], variant }, ...cards.slice(1)],
      }).success,
    ).toBe(variant !== "other");
  },
);

it.each([
  [undefined, true],
  ["small", true],
  ["medium", true],
  ["large", true],
  ["extra-large", false],
])("validates card title size %s", (titleSize, valid) => {
  const cards = introductionFixture.cards;
  expect(
    introductionSchema.safeParse({
      ...introductionFixture,
      cards: [{ ...cards[0], titleSize }, ...cards.slice(1)],
    }).success,
  ).toBe(valid);
});

it.each([undefined, "", "  ", "Go"])(
  "accepts optional card action label %s",
  (actionLabel) => {
    const cards = introductionFixture.cards;
    expect(
      introductionSchema.safeParse({
        ...introductionFixture,
        cards: [{ ...cards[0], actionLabel }, ...cards.slice(1)],
      }).success,
    ).toBe(true);
  },
);
