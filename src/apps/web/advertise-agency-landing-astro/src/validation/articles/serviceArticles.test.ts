// Boundary tests for MDX and JSON service article sources.
import { expect, it } from "vitest";
import servicesFixture from "@site-data/contracts/services.json";
import {
  serviceArticleSourceSchema,
  serviceArticleSchema,
  serviceArticleMetadataSchema,
} from "@/validation/articles/serviceArticles";

it("parses valid article metadata and JSON fallback content", () => {
  const service = servicesFixture.items[0];
  expect(serviceArticleSchema.parse(service.article).title).toBe("Sample");
  expect(
    serviceArticleSourceSchema.safeParse({
      format: "json",
      ...service.article,
      reason: "Fallback",
    }).success,
  ).toBe(false);
});

it("parses stable MDX entries and rejects malformed entry names", () => {
  expect(
    serviceArticleSourceSchema.parse({
      format: "mdx",
      entry: "sample-article",
    }).format,
  ).toBe("mdx");
  expect(
    serviceArticleSourceSchema.safeParse({
      format: "mdx",
      entry: "Bad Entry",
    }).success,
  ).toBe(false);
});

it("accepts external JSON slugs and rejects ambiguous or unsafe references", () => {
  const article = servicesFixture.items[0].article;
  const source = {
    format: "json",
    entry: "sample-article",
    reason: "External fixture",
  };
  expect(serviceArticleSourceSchema.parse(source)).toEqual(source);
  for (const entry of ["../sample", "nested/sample", "sample.json"]) {
    expect(
      serviceArticleSourceSchema.safeParse({ ...source, entry }).success,
    ).toBe(false);
  }
  expect(
    serviceArticleSourceSchema.safeParse({
      ...article,
      ...source,
      reason: "Fallback",
    }).success,
  ).toBe(false);
  expect(
    serviceArticleSourceSchema.safeParse({ ...source, reason: " " }).success,
  ).toBe(false);
});

it("rejects empty content, unapproved copy and unknown metadata", () => {
  const service = servicesFixture.items[0];
  expect(
    serviceArticleSchema.safeParse({
      ...service.article,
      content: [],
    }).success,
  ).toBe(false);
  expect(
    serviceArticleSchema.safeParse({
      ...service.article,
      approved: "yes",
    }).success,
  ).toBe(false);
  expect(
    serviceArticleSourceSchema.safeParse({
      format: "json",
      ...service.article,
      reason: "Fallback",
      extra: true,
    }).success,
  ).toBe(false);
});

it("rejects legacy fields, surplus metadata and blank fallback reasons", () => {
  const article = servicesFixture.items[0].article;
  for (const field of ["lead", "sections", "inquiry"]) {
    expect(
      serviceArticleSchema.safeParse({ ...article, [field]: [] }).success,
    ).toBe(false);
  }
  expect(
    serviceArticleMetadataSchema.safeParse({
      title: "Fixture",
      description: "Fixture",
      approved: false,
      extra: true,
    }).success,
  ).toBe(false);
  expect(
    serviceArticleSourceSchema.safeParse({
      format: "json",
      ...article,
      reason: " ",
    }).success,
  ).toBe(false);
});
