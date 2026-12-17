// @vitest-environment node
// Project source records and resolved articles share metadata constraints.
import { expect, it } from "vitest";
import projectFixture from "@site-data/contracts/project.json";
import { buildProject } from "@tests/helpers/fixtures";
import { expectContentContract } from "@tests/helpers/contentContract";
import { projectCategories } from "@/content/features/catalog/projectCategories";
import {
  createProjectSchemas,
  projectArticleMetadataSchema,
  projectArticleSourceSchema,
} from "@/validation/catalog/projects";

const {
  projectMetadataSchema,
  projectRecordsSchema,
  projectSchema,
  projectsSchema,
} = createProjectSchemas(projectCategories.map(({ slug }) => slug));

const { content, ...metadata } = projectFixture;
const form = {
  type: "order-form",
  formId: "general-inquiry",
  context: "project",
};
const approval = {
  source: "Evidence",
  approvedBy: "Reviewer",
  approvedAt: "2026-10-16",
};

it("enforces the project-record root contract", () => {
  expectContentContract(projectsSchema, [projectFixture], ["category"]);
});

it("parses metadata, resolved projects and article source exports", () => {
  expect(projectMetadataSchema.parse(metadata)).toEqual(metadata);
  expect(projectSchema.parse(projectFixture)).toEqual(projectFixture);
  expect(projectsSchema.parse([])).toEqual([]);
  expect(projectArticleMetadataSchema.parse({ projectId: 1 })).toEqual({
    projectId: 1,
  });
  for (const article of [
    { format: "mdx", entry: "sample" },
    { format: "json", reason: "Fallback", content },
  ]) {
    expect(projectArticleSourceSchema.parse(article)).toEqual(article);
    expect(projectRecordsSchema.parse([{ ...metadata, article }])).toHaveLength(
      1,
    );
  }
});

it("accepts optional metadata and approved published blocks", () => {
  expect(
    projectMetadataSchema.safeParse({
      ...metadata,
      category: null,
      date: "2026-10-16",
      evidence: {
        copy: approval,
        specifications: null,
        timing: null,
        outcome: null,
        attribution: null,
      },
    }).success,
  ).toBe(true);
  expect(
    projectSchema.safeParse({
      ...metadata,
      status: "published",
      content: [
        { type: "paragraph", paragraphs: ["Approved"], provenance: approval },
      ],
    }).success,
  ).toBe(true);
});

it("rejects unknown categories, dates, metadata and malformed sources", () => {
  for (const change of [
    { category: "not-registered" },
    { date: "yesterday" },
    { id: 0 },
    { attribution: "generic" },
    { extra: true },
    { title: undefined },
  ]) {
    expect(
      projectMetadataSchema.safeParse({ ...metadata, ...change }).success,
    ).toBe(false);
  }
  for (const article of [
    { format: "mdx", entry: "" },
    { format: "html", entry: "sample" },
    { format: "json", reason: "", content },
    { format: "json", reason: " ", content },
    { format: "json", reason: "Fallback", content, extra: true },
  ]) {
    expect(projectArticleSourceSchema.safeParse(article).success).toBe(false);
  }
  expect(
    projectArticleMetadataSchema.safeParse({ projectId: -1 }).success,
  ).toBe(false);
  expect(
    projectMetadataSchema.safeParse({ ...metadata, status: "demo" }).success,
  ).toBe(false);
});

it("rejects legacy fields on authored project records", () => {
  const article = { format: "mdx", entry: "sample" };
  for (const field of ["photos", "details", "story", "shortDescription"]) {
    expect(
      projectRecordsSchema.safeParse([{ ...metadata, article, [field]: [] }])
        .success,
    ).toBe(false);
  }
});

it("rejects duplicate record IDs and duplicate resolved IDs", () => {
  expect(
    projectsSchema.safeParse([projectFixture, projectFixture]).success,
  ).toBe(false);
  const record = { ...metadata, article: { format: "mdx", entry: "sample" } };
  expect(projectRecordsSchema.safeParse([record, record]).success).toBe(false);
});

it("requires visible content and publication evidence outside drafts", () => {
  expect(
    projectSchema.safeParse({ ...metadata, status: "draft", content: [] })
      .success,
  ).toBe(true);
  expect(
    projectSchema.safeParse({ ...metadata, status: "published", content: [] })
      .success,
  ).toBe(false);
  expect(
    projectSchema.safeParse({ ...projectFixture, status: "published" }).success,
  ).toBe(false);
});

it("matches embedded form context and category to its owning article", () => {
  expect(
    projectSchema.safeParse({ ...metadata, content: [form] }).success,
  ).toBe(true);
  for (const change of [{ context: "service" }, { category: "other" }]) {
    const result = projectSchema.safeParse({
      ...metadata,
      content: [{ ...form, ...change }],
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(["content", 0]);
    }
  }
});

it("builds valid isolated projects and preserves explicit empty content", () => {
  const project = buildProject();
  expect(projectSchema.safeParse(project).success).toBe(true);
  project.content.length = 0;
  expect(buildProject().content.length).toBeGreaterThan(0);
  expect(buildProject({ content: [] }).content).toEqual([]);
});
