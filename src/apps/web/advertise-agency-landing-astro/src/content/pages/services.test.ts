import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/content/pages/services.json";

afterEach(() => {
  vi.resetModules();
  vi.doUnmock("@site-data/site/content/pages/services.json");
  vi.doUnmock("@/content/features/catalog/services");
  vi.doUnmock("@/content/settings/siteMode");
});

async function load(
  mode: "production" | "development",
  approved: boolean,
  omitTitleSize = false,
) {
  const records = fixture.cards.map(({ id }) => ({
    id,
    name: "Changed service name",
    description: "Changed service description",
    href: `/services/${id}/`,
  }));
  vi.doMock("@site-data/site/content/pages/services.json", () => ({
    default: {
      ...fixture,
      copyApproved: approved,
      cards: fixture.cards.map((card, index) => {
        const { titleSize: _titleSize, ...withoutTitleSize } = card;
        return {
          ...(omitTitleSize ? withoutTitleSize : card),
          copyApproved: approved && index === 0,
        };
      }),
    },
  }));
  vi.doMock("@/content/features/catalog/services", () => ({
    services: { items: records },
    visibleServices: mode === "development" ? records : records.slice(0, 2),
  }));
  vi.doMock("@/content/settings/siteMode", () => ({ siteMode: mode }));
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
  expect(production.visiblePageCatalogItems[0].title).toBe(
    fixture.cards[0].title,
  );
  expect(production.visiblePageCatalogItems[0].description).toBe(
    fixture.cards[0].description,
  );
  expect(production.visiblePageCatalogItems[0].action).toEqual(
    fixture.cards[0].action,
  );
  vi.resetModules();
  const withheld = await load("production", false);
  expect(withheld.visiblePageCards).toEqual([]);
  vi.resetModules();
  const demo = await load("development", false);
  expect(demo.visiblePageCards).toHaveLength(fixture.cards.length);
});

it("loads page cards without a title size", async () => {
  const page = await load("production", true, true);
  expect(page.visiblePageCards[0]).not.toHaveProperty("titleSize");
  expect(page.visiblePageCatalogItems[0].titleSize).toBeUndefined();
});

it("rejects a page card without a catalog record", async () => {
  vi.doMock("@/content/features/catalog/services", () => ({
    services: { items: [] },
    visibleServices: [],
  }));
  vi.doMock("@/content/settings/siteMode", () => ({ siteMode: "development" }));
  await expect(import("./services")).rejects.toThrow(
    "Unknown services page card",
  );
});
