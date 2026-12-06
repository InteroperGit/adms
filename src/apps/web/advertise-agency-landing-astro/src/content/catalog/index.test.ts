import { expect, it, vi } from "vitest";

vi.mock("./projects", () => ({ projects: [] }));
vi.mock("./services", () => ({ visibleServices: [] }));
vi.mock("./pricing", () => ({ pricing: {}, visiblePricingExamples: [] }));
vi.mock("./businessSolutions", () => ({ businessSolutions: {} }));
vi.mock("./catalogCards", () => ({ resolveCatalogCard: () => true }));
vi.mock("./projectCatalog", () => ({ projectCatalogSettings: {} }));
vi.mock("./projectCategories", () => ({ projectCategories: [] }));

it("exposes the catalog API used by article cards", async () => {
  const catalog = await import("./index");
  expect(catalog.projects).toEqual([]);
  expect(catalog.resolveCatalogCard).toBeTypeOf("function");
});
