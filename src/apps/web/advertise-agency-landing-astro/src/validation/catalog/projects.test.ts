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

const { article, ...metadata } = projectFixture;
const { content } = article;
const form = {
  type: "order-form",
  status: "published" as const,
  formId: "general-inquiry",
  context: "project",
} as const;

it("enforces the project-record root contract", () => {
  expectContentContract(projectsSchema, [projectFixture], ["category"]);
});

it("parses metadata, resolved projects and article source exports", () => {
  expect(projectMetadataSchema.parse(metadata)).toEqual(metadata);
  expect(projectSchema.parse(projectFixture)).toEqual(projectFixture);
  expect(projectsSchema.parse([])).toEqual([]);
  expect(
    projectArticleMetadataSchema.parse({ projectId: "synthetic-project-1" }),
  ).toEqual({
    projectId: "synthetic-project-1",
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
    }).success,
  ).toBe(true);
  expect(
    projectSchema.safeParse({
      ...metadata,
      status: "published",
      article: {
        ...article,
        status: "published",
        content: [
          {
            type: "paragraph",
            status: "published" as const,
            paragraphs: ["Approved"],
          },
        ],
      },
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
    projectMetadataSchema.safeParse({ ...metadata, status: "invalid" }).success,
  ).toBe(false);
});

it("rejects legacy fields on authored project records", () => {
  const article = { format: "mdx", entry: "sample" };
  for (const field of [
    "photos",
    "details",
    "story",
    "shortDescription",
    "evidence",
  ]) {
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

it("accepts empty content for draft and published projects", () => {
  expect(
    projectSchema.safeParse(buildProject({ article: { content: [] } })).success,
  ).toBe(true);
  expect(
    projectSchema.safeParse(
      buildProject({ status: "published", article: { content: [] } }),
    ).success,
  ).toBe(true);
  expect(
    projectSchema.safeParse(buildProject({ status: "published" })).success,
  ).toBe(true);
});

it("matches embedded form context and category to its owning article", () => {
  expect(
    projectSchema.safeParse(buildProject({ article: { content: [form] } }))
      .success,
  ).toBe(true);
  for (const change of [{ context: "service" }, { category: "other" }]) {
    const result = projectSchema.safeParse({
      ...projectFixture,
      article: { ...article, content: [{ ...form, ...change }] },
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(["article", "content", 0]);
    }
  }
});

it("builds valid isolated projects and preserves explicit empty content", () => {
  const project = buildProject();
  expect(projectSchema.safeParse(project).success).toBe(true);
  project.article.content.length = 0;
  expect(buildProject().article.content.length).toBeGreaterThan(0);
  expect(buildProject({ article: { content: [] } }).article.content).toEqual(
    [],
  );
});

it("requires a matching article and rejects top-level content", () => {
  expect(projectSchema.safeParse(metadata).success).toBe(false);
  expect(projectSchema.safeParse({ ...projectFixture, content }).success).toBe(
    false,
  );
  for (const [field, value] of [
    ["title", "Different"],
    ["description", "Different"],
  ] as const) {
    const result = projectSchema.safeParse({
      ...projectFixture,
      article: { ...article, [field]: value },
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(
        result.error.issues.some(
          (issue) => issue.path.join(".") === `article.${field}`,
        ),
      ).toBe(true);
    }
  }
  expect(
    projectSchema.safeParse({
      ...projectFixture,
      status: "published",
      article: { ...article, status: "draft" },
    }).success,
  ).toBe(false);
});

it("rejects invalid project identifiers in records, entries and frontmatter", () => {
  const invalid = [
    42,
    "42",
    "",
    " ",
    "UPPER",
    "\u043a\u0438\u0440\u0438\u043b\u043b\u0438\u0446\u0430",
    "a/b",
    "a--b",
    "-a",
    "a-",
    "page",
    "a".repeat(101),
  ];
  for (const id of invalid) {
    expect(projectMetadataSchema.safeParse({ ...metadata, id }).success).toBe(
      false,
    );
    expect(
      projectArticleMetadataSchema.safeParse({ projectId: id }).success,
    ).toBe(false);
    expect(
      projectArticleSourceSchema.safeParse({ format: "mdx", entry: id })
        .success,
    ).toBe(false);
  }
  expect(
    projectMetadataSchema.safeParse({ ...metadata, id: "a".repeat(100) })
      .success,
  ).toBe(true);
});
