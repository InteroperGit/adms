import { expect, it, vi } from "vitest";

vi.mock("@/content/features/catalog/projects", () => ({ projects: [] }));
vi.mock("@/content/features/catalog/services", () => ({ visibleServices: [] }));
vi.mock("@/content/features/catalog/pricing", () => ({
  pricing: {},
  visiblePricingExamples: [],
}));
vi.mock("@/content/features/catalog/businessSolutions", () => ({
  businessSolutions: [],
}));
vi.mock("@/content/features/catalog/catalogCards", () => ({
  resolveCatalogCard: () => true,
}));
vi.mock("@/content/features/catalog/projectCategories", () => ({
  projectCategories: [],
}));

it("exposes the catalog API used by article cards", async () => {
  const catalog = await import("@/content/features/catalog/index");
  expect(catalog.projects).toEqual([]);
  expect(catalog.resolveCatalogCard).toBeTypeOf("function");
});
