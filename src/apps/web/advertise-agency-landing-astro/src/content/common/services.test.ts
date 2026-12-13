import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/content/pages/services.json";

afterEach(() => {
  vi.resetModules();
  vi.doUnmock("@site-data/site/content/pages/services.json");
  vi.doUnmock("@/content/catalog/services");
  vi.doUnmock("@/content/siteMode");
});

async function load(mode: "production" | "development", approved: boolean) {
  const records = fixture.cards.map(({ id }) => ({
    id,
    href: `/services/${id}/`,
  }));
  vi.doMock("@site-data/site/content/pages/services.json", () => ({
    default: {
      ...fixture,
      copyApproved: approved,
      cards: fixture.cards.map((card, index) => ({
        ...card,
        copyApproved: approved && index === 0,
      })),
    },
  }));
  vi.doMock("@/content/catalog/services", () => ({
    services: { items: records },
    visibleServices: mode === "development" ? records : records.slice(0, 2),
  }));
  vi.doMock("@/content/siteMode", () => ({ siteMode: mode }));
  return import("./services");
}

it("keeps page approval separate from catalog visibility", async () => {
  const production = await load("production", true);
  expect(production.visiblePageCards.map((card) => card.id)).toEqual([
    fixture.cards[0].id,
  ]);
  expect(production.visiblePageCatalogItems[0].image).toBe(
    fixture.cards[0].image,
  );
  vi.resetModules();
  const withheld = await load("production", false);
  expect(withheld.visiblePageCards).toEqual([]);
  vi.resetModules();
  const demo = await load("development", false);
  expect(demo.visiblePageCards).toHaveLength(fixture.cards.length);
});

it("rejects a page card without a catalog record", async () => {
  vi.doMock("@/content/catalog/services", () => ({
    services: { items: [] },
    visibleServices: [],
  }));
  vi.doMock("@/content/siteMode", () => ({ siteMode: "development" }));
  await expect(import("./services")).rejects.toThrow(
    "Unknown services page card",
  );
});
