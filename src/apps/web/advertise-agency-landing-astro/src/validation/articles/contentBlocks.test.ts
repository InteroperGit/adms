// @vitest-environment node
// Boundary coverage for every content-block schema and its union.
import { describe, expect, it } from "vitest";
import f from "@site-data/articles/blocks/contentBlockBoundaries.json";
import type { ContentBlock } from "@/types/features/articles/contentBlocks";
import {
  catalogCardsBlock,
  downloadBlock,
  calloutBlock,
  chartBlock,
  contentBlockSchema,
  contentBlocksSchema,
  contentImage,
  footnoteBlock,
  faqBlock,
  headingBlock,
  imageBlock,
  imageGalleryBlock,
  orderFormBlock,
  orderedListBlock,
  paragraphBlock,
  provenance,
  quoteBlock,
  tableBlock,
  tableOfContentsBlock,
  unorderedListBlock,
  videoBlock,
} from "@/validation/articles/contentBlocks";

const blocks = f as ContentBlock[];

describe("content block contracts", () => {
  it("accepts only safe local download paths", () => {
    const block = { type: "download", title: "File", format: "PDF" };
    expect(
      downloadBlock.safeParse({ ...block, href: "/files/demo.pdf" }).success,
    ).toBe(true);
    for (const href of [
      "https://example.com/a",
      "//example.com/a",
      "/\\evil",
      "javascript:alert(1)",
      "/a b",
    ]) {
      expect(downloadBlock.safeParse({ ...block, href }).success).toBe(false);
    }
  });
  it("requires complete, nonempty FAQ pairs", () => {
    const item = { question: "Question?", answer: "Answer." };
    expect(faqBlock.safeParse({ type: "faq", items: [item] }).success).toBe(
      true,
    );
    for (const items of [
      [],
      [{ ...item, question: " " }],
      [{ ...item, answer: "" }],
    ]) {
      expect(faqBlock.safeParse({ type: "faq", items }).success).toBe(false);
    }
  });
  it("validates catalog references as restricted data", () => {
    expect(
      catalogCardsBlock.safeParse({
        type: "catalog-cards",
        catalog: "project",
        recordIds: ["1"],
      }).success,
    ).toBe(true);
    expect(
      catalogCardsBlock.safeParse({
        type: "catalog-cards",
        catalog: "other",
        recordIds: ["1"],
      }).success,
    ).toBe(false);
    expect(
      catalogCardsBlock.safeParse({
        type: "catalog-cards",
        catalog: "project",
        recordIds: [],
      }).success,
    ).toBe(false);
    expect(
      catalogCardsBlock.safeParse({
        type: "catalog-cards",
        catalog: "project",
        recordIds: ["1", "1"],
      }).success,
    ).toBe(false);
    expect(
      catalogCardsBlock.safeParse({
        type: "catalog-cards",
        catalog: "project",
        recordIds: [{ catalog: "service", id: "1" }],
      }).success,
    ).toBe(false);
  });
  it("accepts the versioned fixture through the discriminated union", () => {
    expect(contentBlocksSchema.parse(blocks)).toEqual(blocks);
  });

  it("keeps schema output assignable to the domain block union", () => {
    const output = contentBlockSchema.parse(blocks[0]);
    const typed: ContentBlock = output;
    expect(typed.type).toBe("heading");
  });

  it.each([
    ["heading", headingBlock],
    ["table of contents", tableOfContentsBlock],
    ["paragraph", paragraphBlock],
    ["ordered list", orderedListBlock],
    ["unordered list", unorderedListBlock],
    ["table", tableBlock],
    ["chart", chartBlock],
    ["image", imageBlock],
    ["gallery", imageGalleryBlock],
    ["video", videoBlock],
    ["order form", orderFormBlock],
    ["quote", quoteBlock],
    ["callout", calloutBlock],
    ["footnote", footnoteBlock],
  ] as const)("accepts a valid %s", (_name, schema) => {
    const block = blocks.find((item) => schema.safeParse(item).success);
    expect(block).toBeDefined();
    expect(schema.safeParse(block).success).toBe(true);
  });
});

describe("content block boundaries", () => {
  it.each([
    { type: "heading", level: 0, text: "Heading" },
    { type: "paragraph", paragraphs: [] },
    { type: "ordered-list", items: [" "] },
    { type: "unordered-list", items: [] },
    { type: "table", columns: [], rows: [] },
    { type: "chart", chartType: "bar", series: [] },
    { type: "image", src: "/a.png", alt: " ", width: 1, height: 1 },
    { type: "image-gallery", images: [] },
    { type: "video", src: "/a.txt", alt: "Video", width: 1, height: 1 },
    { type: "order-form", formId: "missing", context: "project" },
    { type: "quote", text: "" },
    { type: "callout", variant: "important", text: " " },
    { type: "callout", variant: "unknown", text: "Text" },
    { type: "footnote", text: "Note", targetId: "bad id" },
  ])("rejects an invalid block: $type", (block) => {
    expect(contentBlockSchema.safeParse(block).success).toBe(false);
  });

  it("validates optional table-of-contents titles and metadata", () => {
    expect(tableOfContentsBlock.parse({ type: "table-of-contents" })).toEqual({
      type: "table-of-contents",
    });
    expect(
      tableOfContentsBlock.parse({
        type: "table-of-contents",
        title: "Contents",
        id: "contents",
      }),
    ).toMatchObject({ title: "Contents", id: "contents" });
    for (const title of ["", "   "]) {
      expect(
        tableOfContentsBlock.safeParse({
          type: "table-of-contents",
          title,
        }).success,
      ).toBe(false);
    }
    expect(
      tableOfContentsBlock.safeParse({
        type: "table-of-contents",
        extra: true,
      }).success,
    ).toBe(false);
  });

  it.each([NaN, Infinity, -Infinity])(
    "rejects a non-finite chart value: %s",
    (value) => {
      expect(
        chartBlock.safeParse({
          type: "chart",
          chartType: "bar",
          series: [{ name: "Series", points: [{ label: "A", value }] }],
        }).success,
      ).toBe(false);
    },
  );

  it("rejects unknown keys and unsafe media URLs", () => {
    expect(
      contentBlockSchema.safeParse({
        type: "paragraph",
        paragraphs: ["Copy"],
        extra: true,
      }).success,
    ).toBe(false);
    expect(
      contentImage.safeParse({
        src: "javascript:alert(1)",
        alt: "Image",
        width: 1,
        height: 1,
      }).success,
    ).toBe(false);
  });

  it("checks table widths and provenance approval pairs", () => {
    expect(
      tableBlock.safeParse({
        type: "table",
        columns: [{ key: "one", label: "One" }],
        rows: [{ cells: ["One", "Two"] }],
      }).success,
    ).toBe(false);
    expect(
      provenance.safeParse({
        source: "Source",
        approvedBy: "Reviewer",
      }).success,
    ).toBe(false);
    expect(
      provenance.safeParse({
        source: "Source",
        approvedBy: "Reviewer",
        approvedAt: "yesterday",
      }).success,
    ).toBe(false);
    expect(
      provenance.safeParse({
        source: "Source",
        approvedBy: "Reviewer",
        approvedAt: "2025-02-29",
      }).success,
    ).toBe(false);
    expect(
      provenance.safeParse({
        source: "Source",
        approvedBy: "Reviewer",
        approvedAt: "2024-02-29",
      }).success,
    ).toBe(true);
  });

  it("validates mobile layouts and row indicators", () => {
    const table = {
      type: "table",
      columns: [
        { key: "name", label: "Name" },
        { key: "value", label: "Value" },
      ],
      rows: [{ cells: ["Name", "Value"], indicators: [null, "yes"] }],
    };

    for (const mobileLayout of [undefined, "list", "table"]) {
      expect(tableBlock.safeParse({ ...table, mobileLayout }).success).toBe(
        true,
      );
    }
    expect(
      tableBlock.safeParse({ ...table, mobileLayout: "grid" }).success,
    ).toBe(false);
    for (const indicators of [[null], ["no", null], [null, "unknown"]]) {
      const rows = [{ ...table.rows[0], indicators }];
      expect(tableBlock.safeParse({ ...table, rows }).success).toBe(false);
    }
  });

  it("accepts safe data sources and rejects unsafe source URLs", () => {
    const source = { label: "Report", url: "https://example.com/report" };
    expect(
      tableBlock.safeParse({
        type: "table",
        source,
        columns: [{ key: "one", label: "One" }],
        rows: [{ cells: ["Value"] }],
      }).success,
    ).toBe(true);
    expect(
      chartBlock.safeParse({
        type: "chart",
        source: { label: "Bad", url: "javascript:alert(1)" },
        chartType: "bar",
        series: [{ name: "Series", points: [{ label: "A", value: 1 }] }],
      }).success,
    ).toBe(false);
    expect(
      chartBlock.safeParse({
        type: "chart",
        source: { label: "Bad", url: "https://user:pass@example.com" },
        chartType: "bar",
        series: [{ name: "Series", points: [{ label: "A", value: 1 }] }],
      }).success,
    ).toBe(false);
  });

  it("rejects duplicate IDs and malformed media status", () => {
    expect(
      contentBlocksSchema.safeParse([
        { type: "paragraph", id: "copy", paragraphs: ["One"] },
        { type: "paragraph", id: "copy", paragraphs: ["Two"] },
      ]).success,
    ).toBe(false);
    expect(
      contentBlocksSchema.safeParse([
        {
          ...blocks[8],
          status: "invalid",
        },
      ]).success,
    ).toBe(false);
    expect(
      contentBlocksSchema.safeParse([
        {
          type: "paragraph",
          paragraphs: ["Copy"],
          status: "published",
        },
      ]).success,
    ).toBe(false);
  });

  it("checks duplicate IDs and missing footnote targets", () => {
    expect(
      contentBlocksSchema.safeParse([
        { type: "paragraph", id: "copy", paragraphs: ["One"] },
        { type: "paragraph", id: "copy", paragraphs: ["Two"] },
      ]).success,
    ).toBe(false);
    expect(
      contentBlocksSchema.safeParse([
        {
          type: "footnote",
          text: "Note",
          targetId: "missing",
        },
      ]).success,
    ).toBe(false);
  });

  it("reports publication issues during array validation", () => {
    const result = contentBlocksSchema.safeParse([
      {
        type: "paragraph",
        paragraphs: ["Draft copy"],
        status: "published",
      },
    ]);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toMatch(/approval/);
    }
  });
});

it.each(["important", "tip", "warning", "takeaway"])(
  "accepts callout variant %s",
  (variant) => {
    expect(
      calloutBlock.safeParse({ type: "callout", variant, text: "Text" })
        .success,
    ).toBe(true);
  },
);
