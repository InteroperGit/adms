// Preserve carousel IDs and schema defaults.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/content/aboutMedia.json";
import { aboutCarousel } from "./aboutCarousel";

afterEach(() => {
  vi.doUnmock("@site-data/site/content/aboutMedia.json");
  vi.resetModules();
});

it("exports authored carousel items with normalized presentation", () => {
  expect(aboutCarousel.items.map(({ id }) => id)).toEqual(
    fixture.items.map(({ id }) => id),
  );
  expect(aboutCarousel.items[0]).toMatchObject(fixture.items[0]);
  expect(aboutCarousel.items[0].presentation).toEqual({
    fontSizeRem: 1.125,
    textColor: "#ffffff",
    overlay: "dark",
    horizontal: "left",
    vertical: "bottom",
    focalPoint: { x: 50, y: 50 },
  });
});

it("rejects malformed carousel data at the export boundary", async () => {
  vi.resetModules();
  vi.doMock("@site-data/site/content/aboutMedia.json", () => ({
    default: {
      ...fixture,
      items: [{ ...fixture.items[0], href: "/incomplete-link" }],
    },
  }));

  await expect(import("./aboutCarousel")).rejects.toThrow(
    "Invalid content in data/content/data/site/content/aboutMedia.json",
  );
});
