// @vitest-environment node
// Offer contracts cover editorial defaults, media and CTA destinations.
import { expect, it } from "vitest";
import offersFixture from "@site-data/contracts/offers.json";
import { expectContentContract } from "@tests/helpers/contentContract";
import {
  offerFocalPointSchema,
  offerPresentationSchema,
  offerSchema,
  offersSchema,
  offerTextContrast,
} from "@/validation/sections/offers";

const offer = offersFixture.items[0];

it("enforces the offers root contract", () => {
  expectContentContract(offersSchema, offersFixture, ["intervalMs"]);
});

it("parses offer exports and supplies presentation and timing defaults", () => {
  expect(offerSchema.parse(offer)).toEqual(offer);
  expect(offerFocalPointSchema.parse({})).toEqual({ x: 50, y: 50 });
  expect(offerPresentationSchema.parse({}).textColor).toBe("#ffffff");
  expect(offerTextContrast("#ffffff", "dark")).toBe(21);
  expect(
    offersSchema.parse({
      ...offersFixture,
      intervalMs: undefined,
      items: [{ ...offer, presentation: undefined }],
    }).intervalMs,
  ).toBe(7000);
  expect(offersSchema.parse({ ...offersFixture, items: [] }).items).toEqual([]);
});

it.each(["", " "])("allows image-only copy: %j", (description) => {
  expect(
    offerSchema.safeParse({
      ...offer,
      description,
      image: { ...offer.image, desktop: { ...offer.image.desktop, alt: "" } },
    }).success,
  ).toBe(true);
});

it.each(["/asset.png", "http://example.test/a", "https://example.test/a"])(
  "accepts media destination %s",
  (image) => {
    expect(
      offerSchema.safeParse({
        ...offer,
        image: {
          ...offer.image,
          desktop: { ...offer.image.desktop, href: image },
        },
      }).success,
    ).toBe(true);
  },
);

it.each([
  "//host/a",
  "/bad path",
  "/bad\\path",
  "#image",
  "https://user:pass@example.test/a",
  "javascript:alert(1)",
])("rejects unsafe image %s", (image) => {
  expect(
    offerSchema.safeParse({
      ...offer,
      image: {
        ...offer.image,
        desktop: { ...offer.image.desktop, href: image },
      },
    }).success,
  ).toBe(false);
});

it("checks CTA fragments, dimensions, contrast, IDs and strict keys", () => {
  expect(offerSchema.safeParse({ ...offer, href: "#order" }).success).toBe(
    true,
  );
  for (const change of [
    { href: "#" },
    {
      image: { ...offer.image, desktop: { ...offer.image.desktop, alt: " " } },
    },
    {
      image: { ...offer.image, desktop: { ...offer.image.desktop, width: 0 } },
    },
    {
      image: {
        ...offer.image,
        desktop: { ...offer.image.desktop, height: 1.5 },
      },
    },
    { extra: true },
    { id: 0 },
    { presentation: { textColor: "#000000", overlay: "dark" } },
  ]) {
    expect(offerSchema.safeParse({ ...offer, ...change }).success).toBe(false);
  }
  expect(offerFocalPointSchema.safeParse({ x: -1, y: 101 }).success).toBe(
    false,
  );
  expect(offerFocalPointSchema.parse({ x: 0, y: 100 })).toEqual({
    x: 0,
    y: 100,
  });
  expect(
    offersSchema.safeParse({
      ...offersFixture,
      items: [offer, offer],
    }).success,
  ).toBe(false);
  expect(
    offersSchema.safeParse({
      ...offersFixture,
      intervalMs: 4999,
    }).success,
  ).toBe(false);
});

it("accepts a complete mobile image variant", () => {
  expect(offerSchema.safeParse(offer).success).toBe(true);
});

it("requires both announcement placeholders and nonblank labels", () => {
  for (const announcementTemplate of ["Slide {current}", "Slide {total}"]) {
    expect(
      offersSchema.safeParse({
        ...offersFixture,
        labels: { ...offersFixture.labels, announcementTemplate },
      }).success,
    ).toBe(false);
  }
  expect(
    offersSchema.safeParse({
      ...offersFixture,
      labels: { ...offersFixture.labels, label: " " },
    }).success,
  ).toBe(false);
});
