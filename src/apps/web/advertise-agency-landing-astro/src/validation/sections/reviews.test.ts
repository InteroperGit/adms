// @vitest-environment node
// Boundary tests for review identity, copy and avatar media.
import { expect, it } from "vitest";
import reviewsFixture from "@site-data/contracts/reviews.json";
import { expectContentContract } from "@tests/helpers/contentContract";
import {
  reviewsContentSchema,
  reviewsSchema,
} from "@/validation/sections/reviews";
import sectionFixture from "@site-data/site/content/sections/reviews.json";

it("validates the review action and rejects unsafe destinations", () => {
  expect(reviewsContentSchema.safeParse(sectionFixture).success).toBe(true);
  expect(
    reviewsContentSchema.safeParse({
      ...sectionFixture,
      section: {
        ...sectionFixture.section,
        action: {
          ...sectionFixture.section.action,
          href: "javascript:alert(1)",
        },
      },
    }).success,
  ).toBe(false);
});

it("requires nonblank page and navigation copy", () => {
  expect(
    reviewsContentSchema.safeParse({
      ...sectionFixture,
      page: { ...sectionFixture.page, title: " " },
    }).success,
  ).toBe(false);
  expect(
    reviewsContentSchema.safeParse({
      ...sectionFixture,
      pageLinkLabel: " ",
    }).success,
  ).toBe(false);
});

it("validates the review placeholder contract", () => {
  expect(
    reviewsContentSchema.safeParse({
      ...sectionFixture,
      placeholder: {
        ...sectionFixture.placeholder,
        src: { ...sectionFixture.placeholder.src, light: "" },
      },
    }).success,
  ).toBe(false);
  expect(
    reviewsContentSchema.safeParse({
      ...sectionFixture,
      placeholder: { ...sectionFixture.placeholder, extra: true },
    }).success,
  ).toBe(false);
  expect(
    reviewsContentSchema.safeParse({
      ...sectionFixture,
      placeholder: { ...sectionFixture.placeholder, width: 0 },
    }).success,
  ).toBe(false);
});

it("enforces the reviews root contract", () => {
  expectContentContract(reviewsSchema, reviewsFixture);
});

it("parses the versioned review fixture", () => {
  expect(reviewsSchema.parse(reviewsFixture)[0].name).toBe("TEST_NAME");
});

it("rejects duplicate IDs and invalid dimensions or media", () => {
  const duplicate = [reviewsFixture[0], reviewsFixture[0]];
  expect(reviewsSchema.safeParse(duplicate).success).toBe(false);
  expect(
    reviewsSchema.safeParse([
      {
        ...reviewsFixture[0],
        avatar: "javascript:alert(1)",
        avatarWidth: 0,
      },
    ]).success,
  ).toBe(false);
});

it("rejects blank required copy and unknown keys", () => {
  expect(
    reviewsSchema.safeParse([
      {
        ...reviewsFixture[0],
        text: " ",
        extra: true,
      },
    ]).success,
  ).toBe(false);
});
