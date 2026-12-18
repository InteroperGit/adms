// Cards and articles share approvals, with stricter article indexing gates.
import { expect, it } from "vitest";
import { buildFixture } from "@tests/helpers/fixtures";
import fixture from "@site-data/contracts/services.json";
import { createServicesSchema } from "@/validation/catalog/services";
import {
  getPublishedServicePaths,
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
  return content;
}

it("uses the service status for catalog visibility and the article for routes", () => {
  const content = approvedContent();
  const service = content.items[0];
  service.status = "draft";
  expect(isServicePublished(content, service)).toBe(false);
  expect(getVisibleServices(content, "production")).toEqual([]);
  expect(getPublishedServicePaths(content, "production")).toEqual([]);
  expect(getVisibleServices(content, "development")).toBe(content.items);

  service.status = "published";
  service.article.status = "draft";
  expect(isServicePublished(content, service)).toBe(true);
  expect(isServiceArticlePublished(content, service, "production")).toBe(false);
  expect(getPublishedServicePaths(content, "production")).toEqual([]);
});

it("requires approved article content and an existing route", () => {
  const content = approvedContent();
  const service = content.items[0];
  expect(isServicePublished(content, service)).toBe(true);
  expect(isServiceArticlePublished(content, service, "production")).toBe(true);
  expect(getVisibleServices(content, "production")).toEqual([service]);
  expect(getPublishedServicePaths(content, "production")).toEqual([
    service.href,
  ]);
  const snapshot = structuredClone(content);
  expect(getVisibleServices(content, "development")).toEqual([service]);
  expect(getPublishedServicePaths(content, "development")).toEqual([]);
  expect(content).toEqual(snapshot);
  service.href = undefined;
  expect(getVisibleServices(content, "production")).toEqual([service]);
  expect(getPublishedServicePaths(content, "production")).toEqual([]);
  service.href = "/services/sample/";
  service.article.status = "draft";
  expect(isServiceArticlePublished(content, service, "production")).toBe(false);
  expect(getVisibleServices(content, "production")).toEqual([service]);
  expect(getPublishedServicePaths(content, "production")).toEqual([]);
  service.article.status = "published";
  service.article.content = [];
  expect(isServiceArticlePublished(content, service, "production")).toBe(false);
  service.article.content = [
    { type: "paragraph", paragraphs: ["Hidden"], status: "draft" },
  ];
  expect(isServiceArticlePublished(content, service, "production")).toBe(false);
  service.article.content[0].status = "draft";
  expect(isServiceArticlePublished(content, service, "production")).toBe(false);
  service.article.content[0].status = "published";
  expect(isServiceArticlePublished(content, service, "development")).toBe(
    false,
  );
  content.items = [];
  expect(getPublishedServicePaths(content, "production")).toEqual([]);
  expect(getVisibleServices(content, "production")).toEqual([]);
});
