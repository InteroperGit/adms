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
  content.copyApproved = true;
  const service = content.items[0];
  service.confirmed = true;
  service.copyApproved = true;
  service.article.approved = true;
  return content;
}

it("requires every card approval and permits explicit preview", () => {
  for (const gate of ["section", "confirmed", "copy"]) {
    const content = approvedContent();
    const service = content.items[0];
    if (gate === "section") {
      content.copyApproved = false;
    }
    if (gate === "confirmed") {
      service.confirmed = false;
    }
    if (gate === "copy") {
      service.copyApproved = false;
    }
    expect(isServicePublished(content, service)).toBe(false);
    expect(getVisibleServices(content, "production")).toEqual([]);
    expect(getPublishedServicePaths(content, "production")).toEqual([]);
    expect(getVisibleServices(content, "development")).toBe(content.items);
  }
});

it("publishes services and articles independently of the catalog image", () => {
  const content = approvedContent();
  const service = content.items[0];
  for (const image of [{ ...service.image!, approved: false }, null]) {
    service.image = image;
    expect(isServicePublished(content, service)).toBe(true);
    expect(getVisibleServices(content, "production")).toEqual([service]);
    expect(isServiceArticlePublished(content, service, "production")).toBe(
      true,
    );
    expect(getPublishedServicePaths(content, "production")).toEqual([
      service.href,
    ]);
  }
});

it("requires approved article content and an existing route", () => {
  const content = approvedContent();
  const service = content.items[0];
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
  service.article.approved = false;
  expect(isServiceArticlePublished(content, service, "production")).toBe(false);
  expect(getVisibleServices(content, "production")).toEqual([service]);
  expect(getPublishedServicePaths(content, "production")).toEqual([]);
  service.article.approved = true;
  service.article.content = [];
  expect(isServiceArticlePublished(content, service, "production")).toBe(false);
  service.article.content = [
    { type: "paragraph", paragraphs: ["Hidden"], status: "draft" },
  ];
  expect(isServiceArticlePublished(content, service, "production")).toBe(false);
  service.article.content[0].status = "demo";
  expect(isServiceArticlePublished(content, service, "production")).toBe(false);
  service.article.content[0].status = "published";
  expect(isServiceArticlePublished(content, service, "development")).toBe(
    false,
  );
  content.items = [];
  expect(getPublishedServicePaths(content, "production")).toEqual([]);
  expect(getVisibleServices(content, "production")).toEqual([]);
});
