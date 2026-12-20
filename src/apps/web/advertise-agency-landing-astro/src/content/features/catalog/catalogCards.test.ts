// @vitest-environment node
import { expect, it, vi } from "vitest";

vi.mock("@/content/features/catalog/projects", () => ({
  projectRecords: [
    { id: "synthetic-project-1", article: { content: [] } },
    { id: "synthetic-project-2", status: "draft", article: { content: [] } },
  ],
  projects: [{ id: "synthetic-project-1" }],
}));
vi.mock("@/content/features/catalog/services", () => ({
  services: { items: [{ id: "service", article: { content: [] } }] },
  visibleServices: [{ id: "service" }],
  publishedServices: [],
}));
vi.mock("@/content/features/catalog/pricing", () => ({
  pricingExamples: [{ id: "price" }],
  visiblePricingExamples: [{ id: "price" }],
  publishedPricingExamples: [],
}));
vi.mock("@/content/features/catalog/businessSolutions", () => ({
  businessSolutions: [{ id: "solution" }],
}));

import {
  assertCatalogReferences,
  resolveCatalogCard,
} from "@/content/features/catalog/catalogCards";

it.each([
  ["project", "synthetic-project-1"],
  ["service", "service"],
  ["pricing", "price"],
  ["businessSolution", "solution"],
] as const)("resolves visible %s references", (catalog, recordId) => {
  expect(
    resolveCatalogCard(
      {
        type: "catalog-cards",
        status: "published" as const,
        catalog,
        recordIds: [recordId],
      },
      recordId,
      "test",
    ),
  ).toBe(true);
});

it("hides known drafts and reports unknown references with their source", () => {
  expect(
    resolveCatalogCard(
      {
        type: "catalog-cards",
        status: "published" as const,
        catalog: "project",
        recordIds: ["synthetic-project-2"],
      },
      "synthetic-project-2",
      "project 3",
    ),
  ).toBe(false);
  expect(() =>
    assertCatalogReferences(
      [
        {
          type: "catalog-cards",
          status: "published" as const,
          catalog: "project",
          recordIds: ["synthetic-project-1", "synthetic-project-99"],
        },
      ],
      "project 3",
    ),
  ).toThrow("project 3: project synthetic-project-99");
});

it("rejects demo cards in published articles", () => {
  expect(() =>
    assertCatalogReferences(
      [
        {
          type: "catalog-cards",
          status: "published" as const,
          catalog: "pricing",
          recordIds: ["price"],
        },
      ],
      "project 1",
      true,
    ),
  ).toThrow("Demo catalog reference in published project 1: pricing price");
});

it("does not reject development-only draft previews in published articles", () => {
  expect(() =>
    assertCatalogReferences(
      [
        {
          type: "catalog-cards",
          status: "published" as const,
          catalog: "project",
          recordIds: ["synthetic-project-2"],
        },
      ],
      "service service",
      true,
    ),
  ).not.toThrow();
});
