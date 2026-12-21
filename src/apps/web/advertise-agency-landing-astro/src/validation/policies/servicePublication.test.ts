// Cards and articles share approvals, with stricter article indexing gates.
import { expect, it } from "vitest";
import { buildFixture } from "@tests/helpers/fixtures";
import fixture from "@site-data/contracts/services.json";
import { createServicesSchema } from "@/validation/catalog/services";
import {
  getPublishedServicePaths,
  getVisibleServicePages,
  getVisibleServices,
  isServiceArticlePublished,
  isServicePublished,
} from "@/validation/policies/servicePublication";

function approvedContent() {
  const schema = createServicesSchema(["/services/sample/"]);
  const content = schema.parse(buildFixture(fixture));

  const service = content.items[0];
  service.status = "published";

  service.article.status = "published";
  service.article.content = [
    {
      type: "paragraph",
      status: "published" as const,
      paragraphs: ["Approved copy"],
    },
  ];
  return content;
}

it("uses the service status for catalog visibility and the article for routes", () => {
  const content = approvedContent();
  const service = content.items[0];
  service.status = "draft";
  expect(isServicePublished(service)).toBe(false);
  expect(getVisibleServices(content, "production")).toEqual([]);
  expect(getPublishedServicePaths(content)).toEqual([]);
  expect(getVisibleServices(content, "development")).toBe(content.items);

  service.status = "published";
  service.article.status = "draft";
  expect(isServicePublished(service)).toBe(true);
  expect(isServiceArticlePublished(service)).toBe(false);
  expect(getPublishedServicePaths(content)).toEqual([]);
});

it("limits preview routes to services with a destination", () => {
  const content = approvedContent();
  const published = content.items[0];
  const draftOwner = {
    ...structuredClone(published),
    status: "draft" as const,
  };
  const draftArticle = structuredClone(published);
  draftArticle.article.status = "draft";
  const missingHref = { ...structuredClone(published), href: undefined };
  const emptyHref = { ...structuredClone(published), href: "" };
  content.items = [published, draftOwner, draftArticle, missingHref, emptyHref];
  const snapshot = structuredClone(content);

  expect(getVisibleServicePages(content, "development")).toEqual([
    published,
    draftOwner,
    draftArticle,
  ]);
  expect(getVisibleServicePages(content, "production")).toEqual([published]);
  expect(getPublishedServicePaths(content)).toEqual([published.href]);
  expect(content).toEqual(snapshot);
});

it("indexes published articles independently of individual block statuses", () => {
  const content = approvedContent();
  const service = content.items[0];
  expect(isServicePublished(service)).toBe(true);
  expect(isServiceArticlePublished(service)).toBe(true);
  expect(getVisibleServices(content, "production")).toEqual([service]);
  expect(getPublishedServicePaths(content)).toEqual([service.href]);
  const snapshot = structuredClone(content);
  expect(getVisibleServices(content, "development")).toEqual([service]);
  expect(getPublishedServicePaths(content)).toEqual([service.href]);
  expect(content).toEqual(snapshot);
  service.href = undefined;
  expect(getVisibleServices(content, "production")).toEqual([service]);
  expect(getPublishedServicePaths(content)).toEqual([]);
  service.href = "/services/sample/";
  service.article.status = "draft";
  expect(isServiceArticlePublished(service)).toBe(false);
  expect(getVisibleServices(content, "production")).toEqual([]);
  expect(getPublishedServicePaths(content)).toEqual([]);
  service.article.status = "published";
  service.article.content = [];
  expect(isServiceArticlePublished(service)).toBe(true);
  service.article.content = [
    { type: "paragraph", paragraphs: ["Hidden"], status: "draft" },
  ];
  expect(isServiceArticlePublished(service)).toBe(true);
  service.article.content[0].status = "draft";
  expect(isServiceArticlePublished(service)).toBe(true);
  service.article.content[0].status = "published";
  expect(isServiceArticlePublished(service)).toBe(true);
  content.items = [];
  expect(getPublishedServicePaths(content)).toEqual([]);
  expect(getVisibleServices(content, "production")).toEqual([]);
});
