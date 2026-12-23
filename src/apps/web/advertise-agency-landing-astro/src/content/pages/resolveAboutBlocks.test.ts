import { describe, expect, it } from "vitest";
import type { ContentBlock } from "@/types/features/articles/contentBlocks";
import { resolveAboutBlocks } from "./resolveAboutBlocks";

const blocks: ContentBlock[] = [
  {
    type: "paragraph",
    id: "project-count",
    paragraphs: ["placeholder"],
    status: "published",
  },
  {
    type: "catalog-cards",
    catalog: "project",
    recordIds: ["draft-one", "published-one"],
    status: "published",
  },
  {
    type: "link-card",
    title: "Все проекты",
    href: "/projects/",
    variant: "link",
    status: "published",
  },
];

const options = {
  serviceIds: ["signs"],
  visibleServiceIds: ["signs"],
  projectIds: ["draft-one", "published-one"],
  visibleProjectIds: ["draft-one"],
  projectCount: { value: "350+", label: "проектов" },
  source: "about.mdx",
};

describe("resolveAboutBlocks", () => {
  it("uses company stats and keeps only visible project records", () => {
    expect(resolveAboutBlocks(blocks, options)).toEqual([
      { ...blocks[0], paragraphs: ["350+ проектов"] },
      { ...blocks[1], recordIds: ["draft-one"] },
      blocks[2],
    ]);
  });

  it("keeps the all-projects link when no selected project is visible", () => {
    expect(
      resolveAboutBlocks(blocks, {
        ...options,
        visibleProjectIds: [],
      }),
    ).toEqual([{ ...blocks[0], paragraphs: ["350+ проектов"] }, blocks[2]]);
  });

  it("omits the project count when the company has no matching statistic", () => {
    expect(
      resolveAboutBlocks(blocks, { ...options, projectCount: undefined }),
    ).toEqual([{ ...blocks[1], recordIds: ["draft-one"] }, blocks[2]]);
  });

  it("rejects unknown service and project references", () => {
    for (const block of [
      {
        type: "catalog-cards",
        catalog: "service",
        recordIds: ["missing-service"],
        status: "published",
      },
      {
        type: "catalog-cards",
        catalog: "project",
        recordIds: ["missing-project"],
        status: "published",
      },
    ] satisfies ContentBlock[]) {
      expect(() => resolveAboutBlocks([block], options)).toThrow("Unknown");
    }
  });
});
