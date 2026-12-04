// Service aggregate imports resolve authored articles and gate public cards.
import { afterEach, expect, it, vi } from "vitest";
import dataFixture from "../../../tests/fixtures/content/site/data/services.json";
// prettier-ignore
import contentFixture from
  "../../../tests/fixtures/content/site/content/services.json";

const fixture = { ...contentFixture, ...dataFixture };

const collection = vi.hoisted(() => ({ entries: [] as unknown[] }));
vi.mock("astro:content", () => ({
  getCollection: async () => collection.entries,
  render: async () => ({
    remarkPluginFrontmatter: {
      content: [{ type: "paragraph", paragraphs: ["Rendered MDX"] }],
    },
  }),
}));

afterEach(() => {
  vi.doUnmock("../siteMode");
  vi.doUnmock("@site-data/site/content/services.json");
  vi.doUnmock("@site-data/site/data/services.json");
  vi.resetModules();
});

it.each(["development", "production"] as const)(
  "applies %s visibility to unapproved services",
  async (mode) => {
    vi.doMock("../siteMode", () => ({ siteMode: mode }));
    const parsed = await load(fixture).result;
    expect(parsed.publishedServices).toEqual([]);
    expect(parsed.visibleServices).toEqual(
      mode === "development" ? parsed.services.items : [],
    );
  },
  15_000,
);

function load(data: Record<string, unknown>, entries: unknown[] = []) {
  vi.resetModules();
  const { items, ...content } = data;
  vi.doUnmock("@site-data/site/content/services.json");
  vi.doMock("@site-data/site/data/services.json", () => ({
    default: { items },
  }));
  vi.doMock("@site-data/site/content/services.json", () => ({
    default: content,
  }));
  collection.entries = entries;
  return { result: import("./services") };
}

function mdxData(entry = fixture.items[0].id) {
  return {
    ...fixture,
    items: [{ ...fixture.items[0], article: { format: "mdx", entry } }],
  };
}

it("normalizes JSON and gates unapproved cards", async () => {
  const parsed = await load(fixture).result;
  expect(parsed.services.items.map(({ id }) => id)).toEqual(
    fixture.items.map(({ id }) => id),
  );
  expect(parsed.services.items[0].article.content).toEqual(
    fixture.items[0].article.content,
  );
  expect(parsed.publishedServices).toEqual([]);
  expect(parsed.visibleServices).toEqual([]);
}, 15_000);

it("renders MDX metadata and blocks", async () => {
  const id = fixture.items[0].id;
  const { result } = load(mdxData(), [
    {
      id,
      data: { title: "MDX", description: "Article", approved: false },
    },
  ]);
  const parsed = await result;
  expect(parsed.services.items[0].article.title).toBe("MDX");
  expect(parsed.services.items[0].article.content[0]).toEqual({
    type: "paragraph",
    paragraphs: ["Rendered MDX"],
  });
});

it("rejects missing articles instead of selecting JSON", async () => {
  const { result } = load(mdxData());
  await expect(result).rejects.toThrow("Missing service article");
});

it("rejects mismatched article IDs before rendering", async () => {
  const { result } = load(mdxData("different"));
  await expect(result).rejects.toThrow("Service article id mismatch");
});
