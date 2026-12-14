import projectCatalogFixture from "@site-data/contracts/projectCatalog.json";
import projectsFixture from "@site-data/site/content/sections/projects.json";
// @vitest-environment node
// Pagination settings must remain positive integral counts.
import { expect, it } from "vitest";

import { expectContentContract } from "@tests/helpers/contentContract";
import {
  projectCatalogPageSchema,
  projectCatalogSchema,
} from "@/validation/catalog/projectCatalog";

it("enforces the project-catalog root contract", () => {
  expectContentContract(projectCatalogSchema, projectCatalogFixture);
});

it("parses the smallest valid page size", () => {
  expect(projectCatalogSchema.parse(projectCatalogFixture)).toEqual({
    pageSize: 1,
  });
});

it.each([0, -1, 1.5, "1", null, Infinity, NaN])(
  "rejects invalid page size %s",
  (pageSize) => {
    expect(projectCatalogSchema.safeParse({ pageSize }).success).toBe(false);
  },
);

it("rejects missing settings and unknown keys", () => {
  expect(projectCatalogSchema.safeParse({}).success).toBe(false);
  expect(
    projectCatalogSchema.safeParse({ pageSize: 1, extra: true }).success,
  ).toBe(false);
});

it("requires nonblank catalog page copy and all control labels", () => {
  const page = {
    title: projectsFixture.catalogTitle,
    subtitle: projectsFixture.catalogSubtitle,
    description: projectsFixture.catalogDescription,
    homeLabel: projectsFixture.catalogHomeLabel,
    labels: projectsFixture.catalogLabels,
  };
  expect(projectCatalogPageSchema.safeParse(page).success).toBe(true);
  expect(
    projectCatalogPageSchema.safeParse({ ...page, title: " " }).success,
  ).toBe(false);
  expect(
    projectCatalogPageSchema.safeParse({
      ...page,
      labels: { ...page.labels, search: "" },
    }).success,
  ).toBe(false);
  const { reset: _reset, ...labels } = page.labels;
  expect(projectCatalogPageSchema.safeParse({ ...page, labels }).success).toBe(
    false,
  );
});
