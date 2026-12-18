// Drafts are editorial previews and never enter production route maps.
import { expect, it } from "vitest";
import { buildProject } from "@tests/helpers/fixtures";
import { projectCategories } from "@/content/features/catalog/projectCategories";
import {
  getAvailableProjectCategories,
  getPublishedProjectPaths,
  getVisibleProjects,
  isProjectPublished,
} from "@/validation/policies/projectPublication";

it("limits drafts to development and excludes nested demos from indexing", () => {
  const published = buildProject({
    id: "synthetic-project-1",
    status: "published",
    article: { content: [] },
  });
  const draft = buildProject({ id: "synthetic-project-2", status: "draft" });
  const nestedDraft = buildProject({
    id: "synthetic-project-3",
    status: "published",
    article: {
      content: [{ type: "paragraph", paragraphs: ["Demo"], status: "draft" }],
    },
  });
  const records = [draft, published, nestedDraft];
  expect(getVisibleProjects(records, "development")).toEqual(records);
  expect(getVisibleProjects(records, "production")).toEqual([
    published,
    nestedDraft,
  ]);
  expect(records.map(isProjectPublished)).toEqual([false, true, false]);
  expect(getPublishedProjectPaths(records)).toEqual([
    "/projects/synthetic-project-1/",
  ]);
  expect(getVisibleProjects([], "development")).toEqual([]);
  expect(getPublishedProjectPaths([])).toEqual([]);
});

it("keeps published owners with nested demo media out of indexable routes", () => {
  const approval = {
    source: "Synthetic fixture",
    rights: "Local test asset",
    approvedBy: "Fixture reviewer",
    approvedAt: "2026-10-19",
  };
  const nestedDraft = buildProject({
    id: "synthetic-project-4",
    status: "published",
    article: {
      content: [
        {
          type: "image-gallery",
          status: "published",
          provenance: approval,
          images: [
            {
              src: "/favicon.svg",
              alt: "Synthetic demo media",
              width: 512,
              height: 512,
              status: "draft",
              provenance: approval,
            },
          ],
        },
      ],
    },
  });
  expect(getVisibleProjects([nestedDraft], "development")).toEqual([
    nestedDraft,
  ]);
  expect(getVisibleProjects([nestedDraft], "production")).toEqual([
    nestedDraft,
  ]);
  expect(isProjectPublished(nestedDraft)).toBe(false);
  expect(getPublishedProjectPaths([nestedDraft])).toEqual([]);
});

it("returns represented categories without assigning a fallback", () => {
  const category = projectCategories[0];
  const classified = buildProject({ category: category.slug });
  const unclassified = buildProject({ category: undefined });
  expect(getAvailableProjectCategories([], projectCategories)).toEqual([]);
  expect(
    getAvailableProjectCategories([unclassified], projectCategories),
  ).toEqual([]);
  expect(
    getAvailableProjectCategories(
      [classified, unclassified, classified],
      projectCategories,
    ),
  ).toEqual([category]);
});
