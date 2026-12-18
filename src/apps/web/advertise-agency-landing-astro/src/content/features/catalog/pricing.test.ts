// Pricing links accept published project destinations only.
import { afterEach, expect, it, vi } from "vitest";
import fixture from "@site-data/site/data/pricing.json";

afterEach(() => {
  vi.doUnmock("@/content/settings/siteMode");
  vi.doUnmock("@/content/features/catalog/projects");
  vi.doUnmock("@site-data/site/data/pricing.json");
  vi.doUnmock("@site-data/site/content/sections/pricing.json");
  vi.resetModules();
});

function load(status: string, linked = false, mode = "development") {
  vi.resetModules();
  vi.doMock("@/content/settings/siteMode", () => ({ siteMode: mode }));
  vi.doMock("@/content/features/catalog/projects", () => ({
    projects: [
      {
        id: "synthetic-project-1",
        status,
        article: {
          title: "Synthetic project",
          description: "Synthetic project",
          status,
          content: [],
        },
      },
    ],
  }));
  const data = structuredClone(fixture);
  if (linked) {
    Object.assign(data[0], {
      href: "/projects/synthetic-project-1",
      price: {
        ...data[0].price,
        context: "current",
        asOf: "2026-01-01",
      },
    });
  }
  vi.doMock("@site-data/site/data/pricing.json", () => ({
    default: data,
  }));
  return import("@/content/features/catalog/pricing");
}

it.each(["development", "production"])(
  "exports demo prices without promotion in %s mode",
  async (mode) => {
    const parsed = await load("demo", false, mode);
    expect(parsed.pricingExamples.map(({ id }) => id)).toEqual(
      fixture.map(({ id }) => id),
    );
    expect(parsed.publishedPricingExamples).toEqual([]);
    expect(parsed.visiblePricingExamples).toEqual(parsed.pricingExamples);
    expect(
      parsed.formatPricingPrice(parsed.pricingExamples[0].price),
    ).toContain("1");
  },
);

it.each(["demo", "draft"])("rejects links to %s projects", async (status) => {
  await expect(load(status, true)).rejects.toThrow(
    "Requires a generated approved agency project route",
  );
});

it("accepts a link to a published project", async () => {
  const parsed = await load("published", true);
  expect(parsed.pricingExamples[0].href).toBe("/projects/synthetic-project-1");
});

it.each([
  [
    "@site-data/site/content/sections/pricing.json",
    { items: [] },
    "site/content/sections/pricing.json",
  ],
  ["@site-data/site/data/pricing.json", [{}], "site/data/pricing.json"],
])("reports invalid content from %s", async (module, data, path) => {
  vi.resetModules();
  vi.doMock("@/content/settings/siteMode", () => ({ siteMode: "production" }));
  vi.doMock("@/content/features/catalog/projects", () => ({ projects: [] }));
  vi.doMock(module, () => ({ default: data }));
  await expect(import("@/content/features/catalog/pricing")).rejects.toThrow(
    path,
  );
});
