// Editorial gates must preserve safe visibility and independent media review.
import { expect, it } from "vitest";
import { buildContentBlocks } from "@tests/helpers/fixtures";
import type { ContentBlock } from "@/types/features/articles/contentBlocks";
import {
  assertPublicationPolicy,
  getPublicationIssues,
  getVisibleBlocks,
} from "@/validation/policies/blockPublication";

const approved = {
  source: "Evidence",
  approvedBy: "Reviewer",
  approvedAt: "2026-10-16",
  rights: "Licensed",
};
const paragraph: ContentBlock = { type: "paragraph", paragraphs: ["Copy"] };

it("removes nested drafts, empty galleries and dangling note chains", () => {
  const gallery = buildContentBlocks().find((b) => b.type === "image-gallery")!;
  if (gallery.type !== "image-gallery") {
    throw new Error("Missing gallery");
  }
  gallery.images[0].status = "draft";
  const blocks: ContentBlock[] = [
    { ...paragraph, id: "hidden", status: "draft" },
    gallery,
    { ...gallery, id: "empty", images: [gallery.images[0]] },
    { type: "footnote", id: "first", text: "Note", targetId: "hidden" },
    { type: "footnote", id: "second", text: "Note", targetId: "first" },
    { type: "footnote", text: "Independent" },
    { type: "footnote", text: "Gallery note", targetId: gallery.id },
  ];
  const snapshot = structuredClone(blocks);
  expect(getVisibleBlocks(blocks)).toEqual([
    { ...gallery, images: [gallery.images[1]] },
    blocks[5],
    blocks[6],
  ]);
  expect(blocks).toEqual(snapshot);
  expect(getVisibleBlocks([])).toEqual([]);
});

it("requires explicit and inherited approval but permits demo copy", () => {
  expect(getPublicationIssues([], "published")).toEqual([]);
  expect(getPublicationIssues([paragraph], "draft")).toEqual([]);
  expect(getPublicationIssues([paragraph], "published")).toEqual([
    { block: 0, message: "Block needs approval" },
  ]);
  for (const provenance of [
    undefined,
    { source: "Evidence", approvedBy: " " },
    { source: "Evidence", approvedBy: "A", approvedAt: " " },
  ]) {
    expect(
      getPublicationIssues(
        [{ ...paragraph, status: "published", provenance }],
        "draft",
      ),
    ).toEqual([{ block: 0, message: "Block needs approval" }]);
  }
  expect(
    getPublicationIssues(
      [
        { ...paragraph, provenance: approved },
        { ...paragraph, status: "draft" },
      ],
      "published",
    ),
  ).toEqual([]);
  const draft = { ...paragraph, status: "draft" as const };
  expect(getPublicationIssues([draft], "draft")).toEqual([]);
  expect(getPublicationIssues([draft], "published")).toEqual([
    { block: 0, message: "Block is draft" },
  ]);
  expect(() =>
    assertPublicationPolicy([paragraph], "draft", "fixture"),
  ).not.toThrow();
});

it("accepts approved copy for every supported content block", () => {
  const blocks = buildContentBlocks().filter(
    (block) => block.type !== "order-form",
  );
  for (const block of blocks) {
    const published = {
      ...block,
      status: "published" as const,
      provenance: approved,
    };
    if (published.type === "image-gallery") {
      published.images = published.images.map((image) => ({
        ...image,
        provenance: approved,
      }));
    }
    expect(getPublicationIssues([published], "published")).toEqual([]);
  }
});

it("checks video rights for each publication trigger and skips drafts", () => {
  const video = buildContentBlocks().find((b) => b.type === "video")!;
  expect(getPublicationIssues([video], "draft")).toEqual([]);
  for (const block of [
    { ...video, status: "draft" as const },
    { ...video, status: "published" as const },
  ]) {
    expect(getPublicationIssues([block], "draft")).toContainEqual({
      block: 0,
      message: "Video needs rights",
    });
  }
  expect(getPublicationIssues([video], "published")).toContainEqual({
    block: 0,
    message: "Video needs rights",
  });
  expect(
    getPublicationIssues([{ ...video, status: "draft" }], "draft"),
  ).toEqual([]);
  expect(
    getPublicationIssues([{ ...video, provenance: approved }], "published"),
  ).toEqual([]);
});

it("requires individual media approvals and rights with source indexes", () => {
  const gallery = buildContentBlocks().find((b) => b.type === "image-gallery")!;
  if (gallery.type !== "image-gallery") {
    throw new Error("Missing gallery");
  }
  gallery.status = "published";
  gallery.provenance = approved;
  gallery.images[0].status = "draft";
  expect(getPublicationIssues([paragraph, gallery], "draft")).toEqual([
    { block: 1, message: "Media 2 needs approval" },
  ]);
  gallery.images[1].provenance = approved;
  expect(getPublicationIssues([gallery], "draft")).toEqual([]);
  gallery.status = "draft";
  gallery.images[1].provenance = { source: "Evidence", rights: " " };
  expect(getPublicationIssues([gallery], "draft")).toEqual([
    { block: 0, message: "Media 2 needs rights" },
  ]);
  const image = buildContentBlocks().find((b) => b.type === "image")!;
  expect(getPublicationIssues([image], "draft")).toEqual([]);
  expect(
    getPublicationIssues([{ ...image, status: "draft" }], "draft"),
  ).toEqual([{ block: 0, message: "Media 1 needs rights" }]);
  expect(getPublicationIssues([{ ...image }], "draft")).toContainEqual({
    block: 0,
    message: "Media 1 needs rights",
  });
  gallery.images[1] = { ...gallery.images[1] };
  expect(getPublicationIssues([gallery], "draft")).toContainEqual({
    block: 0,
    message: "Media 2 needs rights",
  });
});

it("throws source-labelled diagnostics and accepts valid copy", () => {
  expect(() => assertPublicationPolicy([], "draft", "empty")).not.toThrow();
  expect(() =>
    assertPublicationPolicy([paragraph], "published", "case.mdx"),
  ).toThrow(
    "Publication policy failed in case.mdx:\n" +
      "content.0: Block needs approval",
  );
});

it("requires independent media evidence before publication", async () => {
  const { isVisibleMedia } =
    await import("@/validation/policies/blockPublication");
  const provenance = { source: "source", rights: "rights" };
  expect(isVisibleMedia({ status: "draft", provenance })).toBe(false);
  expect(isVisibleMedia({ status: "draft" })).toBe(false);
  expect(isVisibleMedia({ status: "draft", provenance })).toBe(true);
  expect(isVisibleMedia({ status: "published", provenance })).toBe(false);
  expect(
    isVisibleMedia({
      status: "published",
      provenance: {
        ...provenance,
        approvedBy: "editor",
        approvedAt: "2026-01-01",
      },
    }),
  ).toBe(true);
});

it("requires rights for a published download", () => {
  const block: ContentBlock = {
    type: "download",
    href: "/example.pdf",
    title: "Example",
    format: "PDF",
    status: "published",
    provenance: { ...approved, rights: null },
  };
  expect(getPublicationIssues([block], "draft")).toEqual([
    { block: 0, message: "Download needs rights" },
  ]);
  expect(
    getPublicationIssues([{ ...block, provenance: approved }], "draft"),
  ).toEqual([]);
});
