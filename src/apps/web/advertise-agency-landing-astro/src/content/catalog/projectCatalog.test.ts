// Catalog export provides a positive integral pagination size.
import { expect, it } from "vitest";
import fixture from "@site-data/site/content/sections/projects.json";
import { projectCatalogSettings } from "@/content/catalog/projectCatalog";

it("exports the configured positive page size", () => {
  expect(projectCatalogSettings).toEqual({ pageSize: fixture.pageSize });
  expect(Number.isInteger(projectCatalogSettings.pageSize)).toBe(true);
  expect(projectCatalogSettings.pageSize).toBeGreaterThan(0);
});
