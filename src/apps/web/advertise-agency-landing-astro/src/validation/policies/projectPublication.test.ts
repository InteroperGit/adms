// Drafts are editorial previews and never enter production route maps.
import { expect, it } from "vitest";
import { buildProject } from "@tests/helpers/fixtures";
import { projectCategories } from "@/content/features/catalog/projectCategories";
import {
  getAvailableProjectCategories,
  getPublishedProjectPaths,
  getVisibleProjects,
  isProjectArticlePublished,
  isProjectPagePublished,
  isProjectPublished,
} from "@/validation/policies/projectPublication";

it("limits draft projects to development and indexes published owners", () => {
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
      status: "published",
      content: [{ type: "paragraph", paragraphs: ["Demo"], status: "draft" }],
    },
  });
  const records = [draft, published, nestedDraft];
  expect(getVisibleProjects(records, "development")).toEqual(records);
  expect(getVisibleProjects(records, "production")).toEqual([
    published,
    nestedDraft,
  ]);
  expect(records.map(isProjectPublished)).toEqual([false, true, true]);
  expect(records.map(isProjectArticlePublished)).toEqual([false, true, true]);
  expect(getPublishedProjectPaths(records)).toEqual([
    "/projects/synthetic-project-1/",
    "/projects/synthetic-project-3/",
  ]);
  expect(getVisibleProjects([], "development")).toEqual([]);
  expect(getPublishedProjectPaths([])).toEqual([]);
});

it("keeps preview routes out of the sitemap for either draft status", () => {
  const published = buildProject({ id: "published", status: "published" });
  const draftOwner = buildProject({ id: "draft-owner", status: "draft" });
  const draftArticle = buildProject({
    id: "draft-article",
    status: "published",
    article: { status: "draft" },
  });
  const records = [published, draftOwner, draftArticle];

  expect(getVisibleProjects(records, "development")).toEqual(records);
  expect(getVisibleProjects(records, "production")).toEqual([published]);
  expect(getPublishedProjectPaths(records)).toEqual(["/projects/published/"]);
});

it("keeps published owners with a draft gallery indexable", () => {
  const nestedDraft = buildProject({
    id: "synthetic-project-4",
    status: "published",
    article: {
      content: [
        {
          type: "image-gallery",
          status: "draft",

          images: [
            {
              src: "/favicon.svg",
              alt: "Synthetic demo media",
              width: 512,
              height: 512,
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
  expect(isProjectPublished(nestedDraft)).toBe(true);
  expect(isProjectPagePublished(nestedDraft)).toBe(true);
  expect(getPublishedProjectPaths([nestedDraft])).toEqual([
    "/projects/synthetic-project-4/",
  ]);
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
