import { expect, it, vi } from "vitest";

vi.mock("@/content/catalog/projects", () => ({ projects: [] }));
vi.mock("@/content/catalog/services", () => ({ visibleServices: [] }));
vi.mock("@/content/catalog/pricing", () => ({
  pricing: {},
  visiblePricingExamples: [],
}));
vi.mock("@/content/catalog/businessSolutions", () => ({
  businessSolutions: {},
}));
vi.mock("@/content/catalog/catalogCards", () => ({
  resolveCatalogCard: () => true,
}));
vi.mock("@/content/catalog/projectCatalog", () => ({
  projectCatalogSettings: {},
}));
vi.mock("@/content/catalog/projectCategories", () => ({
  projectCategories: [],
}));

it("exposes the catalog API used by article cards", async () => {
  const catalog = await import("@/content/catalog/index");
  expect(catalog.projects).toEqual([]);
  expect(catalog.resolveCatalogCard).toBeTypeOf("function");
});
