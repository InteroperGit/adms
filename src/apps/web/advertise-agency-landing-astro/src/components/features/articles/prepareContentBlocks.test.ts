import { expect, it } from "vitest";
import type { ContentBlock } from "@/types/features/articles/contentBlocks";
import { prepareContentBlocks, wrapperId } from "./prepareContentBlocks";

it("reserves IDs and associates subsections with their preceding section", () => {
  const blocks: ContentBlock[] = [
    { type: "heading", status: "published", level: 3, text: "Before" },
    { type: "heading", status: "published", level: 2, text: "Section" },
    { type: "heading", status: "published", level: 3, text: "Section" },
    { type: "heading", status: "published", level: 4, text: "Excluded" },
    { type: "paragraph", status: "published", id: "section", paragraphs: [] },
    { type: "heading", status: "published", level: 2, text: "!!!" },
  ];
  const { anchors, tocHeadings } = prepareContentBlocks(blocks);
  expect(tocHeadings.map(({ anchor, parent }) => ({ anchor, parent }))).toEqual(
    [
      { anchor: "before", parent: undefined },
      { anchor: "section-2", parent: undefined },
      { anchor: "section-3", parent: "section-2" },
      { anchor: "heading", parent: undefined },
    ],
  );
  expect(anchors.get(blocks[1])).toBe("section-2");
  expect(anchors.has(blocks[3])).toBe(false);
});

it("transliterates Cyrillic headings and keeps generated anchors unique", () => {
  const first = {
    type: "heading",
    status: "published",
    level: 2,
    text: "Наши услуги",
  } as const;
  const second = {
    type: "heading",
    status: "published",
    level: 2,
    text: "Наши услуги",
  } as const;
  const fallback = {
    type: "heading",
    status: "published",
    level: 2,
    text: "!!!",
  } as const;

  const { anchors, tocHeadings } = prepareContentBlocks([
    first,
    second,
    fallback,
  ]);

  expect(anchors.get(first)).toBe("nashi-uslugi");
  expect(anchors.get(second)).toBe("nashi-uslugi-2");
  expect(anchors.get(fallback)).toBe("heading");
  expect(tocHeadings.map(({ anchor }) => anchor)).toEqual([
    "nashi-uslugi",
    "nashi-uslugi-2",
    "heading",
  ]);
});

it("resolves the first matching footnote", () => {
  const blocks: ContentBlock[] = [
    { type: "paragraph", status: "published", paragraphs: [] },
    {
      type: "image",
      status: "published",
      src: "/a.webp",
      alt: "A",
      width: 10,
      height: 10,
    },
    {
      type: "footnote",
      status: "published",
      id: "note",
      reference: "1",
      text: "Note",
      targetId: "table",
    },
  ];
  const prepared = prepareContentBlocks(blocks);
  expect(prepared.footnoteForTable("table")).toEqual({
    reference: "1",
    href: "#note",
  });
  expect(prepared.footnoteForTable()).toBeUndefined();
  expect(prepared.footnoteForTable("missing")).toBeUndefined();
});

it("keeps wrapper IDs only for blocks without their own target", () => {
  expect(
    wrapperId({
      type: "heading",
      status: "published",
      id: "title",
      level: 2,
      text: "Title",
    }),
  ).toBeUndefined();
  expect(
    wrapperId({
      type: "paragraph",
      status: "published",
      id: "copy",
      paragraphs: [],
    }),
  ).toBe("copy");
});
