// Resolve articles before applying public project and category views.
import { afterEach, expect, it, vi } from "vitest";
import { buildProject } from "@tests/helpers/fixtures";
import { projectCategories } from "@/content/features/catalog/projectCategories";

afterEach(() => {
  vi.doUnmock("astro:content");
  vi.doUnmock("@site-data/site/data/projects.json");
  vi.unstubAllEnvs();
  vi.resetModules();
});

function record(id: number, format: "json" | "mdx" = "json") {
  const { article, ...metadata } = buildProject({
    id: `synthetic-project-${id}`,
    status: "published",
    article: {
      content: [
        {
          type: "paragraph",
          paragraphs: ["Article"],
          status: "published",
          provenance: {
            source: "Synthetic test fixture",
            approvedBy: "Fixture reviewer",
            approvedAt: "2026-10-19",
          },
        },
      ],
    },
  });
  return {
    ...metadata,
    article:
      format === "json"
        ? { format, reason: "Synthetic fixture", content: article.content }
        : { format, entry: `synthetic-project-${id}` },
  };
}

function load(
  records: unknown[],
  entries: unknown[] = [],
  mode: "development" | "production" = "production",
) {
  vi.resetModules();
  vi.stubEnv("SITE_MODE", mode);
  const render = vi.fn(async () => ({
    remarkPluginFrontmatter: {
      content: [
        {
          type: "paragraph",
          paragraphs: ["Rendered MDX"],
          status: "draft",
        },
      ],
    },
  }));
  vi.doMock("@site-data/site/data/projects.json", () => ({
    default: records,
  }));
  vi.doMock("astro:content", () => ({
    getCollection: vi.fn(async () => entries),
    render,
  }));
  return { result: import("@/content/features/catalog/projects"), render };
}

it("resolves article formats and hides draft categories", async () => {
  const [visibleCategory, draftCategory] = projectCategories;
  const draft = {
    ...record(3),
    status: "draft",
    category: draftCategory.slug,
  };
  const { result, render } = load(
    [
      { ...record(1), category: visibleCategory.slug },
      { ...record(2, "mdx"), category: null },
      draft,
    ],
    [{ id: "synthetic-project-2", data: { projectId: "synthetic-project-2" } }],
  );
  const parsed = await result;
  expect(parsed.projectRecords.map(({ id }) => id)).toEqual([
    "synthetic-project-1",
    "synthetic-project-2",
    "synthetic-project-3",
  ]);
  expect(parsed.projects.map(({ id }) => id)).toEqual([
    "synthetic-project-1",
    "synthetic-project-2",
  ]);
  for (const project of parsed.projectRecords) {
    expect(project.article).toMatchObject({
      title: project.title,
      description: project.description,
      status: project.status,
    });
    expect(project).not.toHaveProperty("content");
  }
  expect(parsed.projects[1].article.content[0]).toEqual({
    type: "paragraph",
    paragraphs: ["Rendered MDX"],
    status: "draft",
  });
  expect(parsed.availableProjectCategories).toEqual([visibleCategory]);
  expect(render).toHaveBeenCalledOnce();
});

it.each([
  {
    mode: "development" as const,
    visible: ["synthetic-project-1", "synthetic-project-2"],
  },
  { mode: "production" as const, visible: ["synthetic-project-1"] },
])(
  "applies $mode visibility to published and draft projects",
  async ({ mode, visible }) => {
    const published = record(1);
    published.status = "published";
    const draft = record(2);
    draft.status = "draft";
    const { result } = load([published, draft], [], mode);
    const parsed = await result;
    expect(parsed.projectRecords.map(({ id }) => id)).toEqual([
      "synthetic-project-1",
      "synthetic-project-2",
    ]);
    expect(parsed.projects.map(({ id }) => id)).toEqual(visible);
  },
);

it("loads named and anonymized client labels without attribution", async () => {
  const named = record(1);
  named.client = "North Market";
  const anonymized = record(2);
  anonymized.client = "Client 4";

  const { result } = load([named, anonymized]);
  const parsed = await result;

  expect(parsed.projects.map(({ client }) => client)).toEqual([
    "North Market",
    "Client 4",
  ]);
  for (const project of parsed.projectRecords) {
    expect(project).not.toHaveProperty("attribution");
  }
});

it.each([
  { entries: [] },
  {
    entries: [
      { id: "synthetic-project-1", data: { projectId: "synthetic-project-2" } },
    ],
  },
])(
  "rejects absent or mismatched MDX without fallback %#",
  async ({ entries }) => {
    const { result, render } = load([record(1, "mdx")], entries);
    await expect(result).rejects.toThrow("Missing/mismatched project article");
    expect(render).not.toHaveBeenCalled();
  },
);

it("rejects a reference whose entry ID differs from its project", async () => {
  const source = record(1, "mdx");
  source.article = { format: "mdx", entry: "synthetic-project-2" };
  await expect(
    load(
      [source],
      [
        {
          id: "synthetic-project-2",
          data: { projectId: "synthetic-project-1" },
        },
      ],
    ).result,
  ).rejects.toThrow("Missing/mismatched project article");
});

it("resets collections between imports", async () => {
  expect((await load([record(1)]).result).projects).toHaveLength(1);
  expect((await load([]).result).projects).toEqual([]);
});
