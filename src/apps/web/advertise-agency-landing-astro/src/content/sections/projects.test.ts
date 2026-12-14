// Catalog export provides a positive integral pagination size.
import { expect, it } from "vitest";
import fixture from "@site-data/site/content/sections/projects.json";
import {
  projectCatalogSettings,
  projectCatalogPage,
} from "@/content/sections/projects";

it("exports the configured positive page size", () => {
  expect(projectCatalogSettings).toEqual({ pageSize: fixture.pageSize });
  expect(Number.isInteger(projectCatalogSettings.pageSize)).toBe(true);
  expect(projectCatalogSettings.pageSize).toBeGreaterThan(0);
});

it("exports the configured catalog page copy", () => {
  expect(projectCatalogPage).toEqual({
    title: fixture.catalogTitle,
    subtitle: fixture.catalogSubtitle,
    description: fixture.catalogDescription,
    homeLabel: fixture.catalogHomeLabel,
    labels: fixture.catalogLabels,
  });
});
