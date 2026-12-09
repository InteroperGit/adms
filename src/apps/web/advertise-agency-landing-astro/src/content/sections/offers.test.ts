// Offer exports preserve authored order and derive enabled items consistently.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/content/sections/offers.json";
import { enabledOffers, offers } from "@/content/sections/offers";

afterEach(() => {
  vi.doUnmock("@site-data/site/content/sections/offers.json");
  vi.resetModules();
});

it("exports normalized offers with source IDs and order", () => {
  expect(offers.items.map(({ id }) => id)).toEqual(
    fixture.items.map(({ id }) => id),
  );
  expect(enabledOffers).toEqual(offers.items);
  expect(offers.items[0].description).toBe(fixture.items[0].description);
});

it("filters disabled offers without reordering enabled items", async () => {
  vi.resetModules();
  vi.doMock("@site-data/site/content/sections/offers.json", () => ({
    default: {
      ...fixture,
      items: fixture.items.map((item, index) => ({
        ...item,
        enabled: index !== 1,
      })),
    },
  }));

  const parsed = await import("@/content/sections/offers");
  expect(parsed.offers.items.map(({ id }) => id)).toEqual(
    fixture.items.map(({ id }) => id),
  );
  expect(parsed.enabledOffers.map(({ id }) => id)).toEqual(
    fixture.items.filter((_, index) => index !== 1).map(({ id }) => id),
  );
});

it("rejects an invalid offer interval at the export boundary", async () => {
  vi.resetModules();
  vi.doMock("@site-data/site/content/sections/offers.json", () => ({
    default: { ...fixture, intervalMs: 4999 },
  }));

  await expect(import("@/content/sections/offers")).rejects.toThrow(
    "Invalid content in data/content/data/site/content/sections/offers.json",
  );
});
