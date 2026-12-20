// Service aggregate imports resolve authored articles and gate public cards.
// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import dataFixture from "@site-data/site/data/services.json";
// prettier-ignore
import contentFixture from
  "@site-data/site/content/sections/services.json";

const fixture = { ...contentFixture, ...dataFixture };

const collection = vi.hoisted(() => ({ entries: [] as unknown[] }));
vi.mock("astro:content", () => ({
  getCollection: async () => collection.entries,
  render: async () => ({
    remarkPluginFrontmatter: {
      content: [
        {
          type: "paragraph",
          status: "published" as const,
          paragraphs: ["Rendered MDX"],
        },
      ],
    },
  }),
}));

afterEach(() => {
  vi.doUnmock("@/content/settings/siteMode");
  vi.doUnmock("@site-data/site/content/sections/services.json");
  vi.doUnmock("@site-data/site/data/services.json");
  vi.resetModules();
});

it.each(["development", "production"] as const)(
  "applies %s visibility to unapproved services",
  async (mode) => {
    vi.doMock("@/content/settings/siteMode", () => ({ siteMode: mode }));
    const parsed = await load(fixture).result;
    expect(parsed.publishedServices).toEqual([]);
    expect(parsed.visibleServices).toEqual(
      mode === "development" ? parsed.services.items : [],
    );
  },
  15_000,
);

function load(
  data: Record<string, unknown>,
  entries: unknown[] = fixture.items
    .filter((item) => item.article.format === "mdx")
    .map(({ id }) => ({
      id,
      data: { title: "MDX", description: "Article", status: "draft" },
    })),
) {
  vi.resetModules();
  const { items, ...content } = data;
  vi.doUnmock("@site-data/site/content/sections/services.json");
  vi.doMock("@site-data/site/data/services.json", () => ({
    default: { items },
  }));
  vi.doMock("@site-data/site/content/sections/services.json", () => ({
    default: content,
  }));
  collection.entries = entries;
  return { result: import("@/content/features/catalog/services") };
}

function mdxData(entry = fixture.items[0].id) {
  return {
    ...fixture,
    cards: fixture.cards.filter((card) => card.id === fixture.items[0].id),
    items: [{ ...fixture.items[0], article: { format: "mdx", entry } }],
  };
}

it("builds cards in configured order from visible service data", async () => {
  vi.doMock("@/content/settings/siteMode", () => ({ siteMode: "development" }));
  const parsed = await load(fixture).result;
  const selected = [parsed.services.items[1], parsed.services.items[0]];
  const cards = parsed.toServiceCatalogItems(selected);
  expect(cards.map((card) => card.id)).toEqual(
    fixture.cards
      .filter((card) => selected.some((item) => item.id === card.id))
      .map((card) => card.id),
  );
  const record = selected.find((item) => item.id === cards[0].id)!;
  const config = fixture.cards.find((card) => card.id === cards[0].id)!;
  expect(cards[0]).toMatchObject({
    title: record.name,
    description: record.description,
    action: config.action,
  });
  expect(parsed.toServiceCatalogItems([])).toEqual([]);
  const action = {
    label: "Custom action",
    href: "/different-destination/",
    ariaLabel: "Custom accessible name",
    style: "filled" as const,
  };
  const input = { id: record.id, width: 1, height: 1 };
  record.href = undefined;
  const [custom, withoutAction] = parsed.buildServiceCards(
    [{ ...input, action }, input],
    "fixture.json",
  );
  expect(custom.action).toEqual(action);
  expect(withoutAction.action).toBeUndefined();
  expect(() =>
    parsed.buildServiceCards(
      [{ id: "unknown", width: 1, height: 1 }],
      "fixture.json",
      [],
    ),
  ).toThrow("fixture.json: Unknown service card: unknown");
});

it("filters production cards by service status", async () => {
  const parsed = await load(fixture).result;
  expect(parsed.toServiceCatalogItems(parsed.services.items)).toEqual([]);
});

it("normalizes external articles and gates unapproved cards", async () => {
  const parsed = await load(fixture).result;
  expect(parsed.services.items.map(({ id }) => id)).toEqual(
    fixture.items.map(({ id }) => id),
  );
  expect(parsed.services.items[0].article.content).toEqual([
    {
      type: "paragraph",
      status: "published" as const,
      paragraphs: ["Rendered MDX"],
    },
  ]);
  expect(parsed.publishedServices).toEqual([]);
  expect(parsed.visibleServices).toEqual([]);
}, 15_000);

it("renders MDX metadata and blocks", async () => {
  const id = fixture.items[0].id;
  const { result } = load(mdxData(), [
    {
      id,
      data: { title: "MDX", description: "Article", status: "draft" },
    },
  ]);
  const parsed = await result;
  expect(parsed.services.items[0].article.title).toBe("MDX");
  expect(parsed.services.items[0].article.content[0]).toEqual({
    type: "paragraph",
    status: "published" as const,
    paragraphs: ["Rendered MDX"],
  });
});

it("rejects legacy inline articles before resolving sources", async () => {
  const data = mdxData();
  const article = {
    format: "json",
    reason: "Legacy fixture",
    title: "Inline",
    description: "Inline article",
    status: "draft",
    content: [
      { type: "paragraph", status: "published" as const, paragraphs: ["Copy"] },
    ],
  };
  await expect(
    load({ ...data, items: [{ ...data.items[0], article }] }).result,
  ).rejects.toThrow();
});

it("loads and validates an external JSON article", async () => {
  const parsed = await load(fixture).result;
  const article = parsed.services.items.find(({ id }) => id === "vyveski");
  expect(article?.article.content[0]).toEqual({
    type: "paragraph",
    status: "published" as const,
    paragraphs: ["Synthetic external JSON article content"],
  });
  expect(parsed.visibleServices).not.toContain(article);
});

it("rejects a missing external JSON article for its service", async () => {
  const id = fixture.items[0].id;
  const data = {
    ...mdxData(),
    items: [
      {
        ...fixture.items[0],
        article: { format: "json", entry: id, reason: "External fixture" },
      },
    ],
  };
  await expect(load(data).result).rejects.toThrow(
    `Missing service article: ${id}`,
  );
});

it("rejects missing articles instead of selecting JSON", async () => {
  const { result } = load(mdxData(), []);
  await expect(result).rejects.toThrow("Missing service article");
});

it.each(["mdx", "json"])(
  "rejects a mismatched %s reference",
  async (format) => {
    const data = mdxData();
    const service = data.items[0];
    const { result } = load({
      ...data,
      items: [
        {
          ...service,
          article:
            format === "json"
              ? { format, entry: "different", reason: "External fixture" }
              : { format, entry: "different" },
        },
      ],
    });
    await expect(result).rejects.toThrow(
      `Service article id mismatch: ${service.id} references different`,
    );
  },
);
