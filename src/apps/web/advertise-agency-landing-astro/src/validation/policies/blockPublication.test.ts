import { expect, it } from "vitest";
import type { ContentBlock } from "@/types/features/articles/contentBlocks";
import { buildContentBlocks } from "@tests/helpers/fixtures";
import { getVisibleBlocks } from "./blockPublication";

it("shows drafts in development and filters them in production", () => {
  const blocks: ContentBlock[] = [
    { type: "paragraph", status: "draft", id: "hidden", paragraphs: ["Draft"] },
    { type: "paragraph", status: "published", paragraphs: ["Public"] },
    {
      type: "footnote",
      status: "published",
      id: "note",
      text: "Note",
      targetId: "hidden",
    },
    { type: "footnote", status: "published", text: "Note", targetId: "note" },
  ];
  const original = structuredClone(blocks);
  expect(getVisibleBlocks(blocks, "development")).toEqual(blocks);
  expect(getVisibleBlocks(blocks, "production")).toEqual([blocks[1]]);
  expect(blocks).toEqual(original);
});

it("uses the gallery status for all its images", () => {
  const gallery = buildContentBlocks().find(
    (block) => block.type === "image-gallery",
  )!;
  if (gallery.type !== "image-gallery") {
    throw new Error("Missing gallery");
  }
  const draft = { ...gallery, status: "draft" as const };
  expect(getVisibleBlocks([draft], "development")).toEqual([draft]);
  expect(getVisibleBlocks([draft], "production")).toEqual([]);
  expect(getVisibleBlocks([gallery], "production")).toEqual([gallery]);
});
