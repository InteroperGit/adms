// Pricing links accept published project destinations only.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/content/sections/pricing.json";

afterEach(() => {
  vi.doUnmock("@/content/siteMode");
  vi.doUnmock("@/content/catalog/projects");
  vi.doUnmock("@site-data/site/content/sections/pricing.json");
  vi.resetModules();
});

function load(status: string, linked = false, mode = "development") {
  vi.resetModules();
  vi.doMock("@/content/siteMode", () => ({ siteMode: mode }));
  vi.doMock("@/content/catalog/projects", () => ({
    projects: [{ id: 1, status, content: [] }],
  }));
  const data = structuredClone(fixture);
  if (linked) {
    Object.assign(data.items[0], {
      href: "/projects/1",
      price: {
        ...data.items[0].price,
        context: "current",
        asOf: "2026-01-01",
      },
    });
  }
  vi.doMock("@site-data/site/content/sections/pricing.json", () => ({
    default: data,
  }));
  return import("@/content/catalog/pricing");
}

it.each(["development", "production"])(
  "exports demo prices without promotion in %s mode",
  async (mode) => {
    const parsed = await load("demo", false, mode);
    expect(parsed.pricing.items.map(({ id }) => id)).toEqual(
      fixture.items.map(({ id }) => id),
    );
    expect(parsed.publishedPricingExamples).toEqual([]);
    expect(parsed.visiblePricingExamples).toEqual(parsed.pricing.items);
    expect(parsed.formatPricingPrice(parsed.pricing.items[0].price)).toContain(
      "1",
    );
  },
);

it.each(["demo", "draft"])("rejects links to %s projects", async (status) => {
  await expect(load(status, true)).rejects.toThrow(
    "Requires a generated approved agency project route",
  );
});

it("accepts a link to a published project", async () => {
  const parsed = await load("published", true);
  expect(parsed.pricing.items[0].href).toBe("/projects/1");
});
