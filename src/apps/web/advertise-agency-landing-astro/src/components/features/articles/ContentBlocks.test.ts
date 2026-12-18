// @vitest-environment node
// Component coverage keeps every content block's semantic and fallback output.
import { expect, it } from "vitest";
import { getAllByRole, getByRole, queryByRole } from "@testing-library/dom";
import ContentBlocks from "@/components/features/articles/ContentBlocks.astro";
import fixture from "@site-data/articles/blocks/renderingBlocks.json";
import type { ContentBlock } from "@/types/features/articles/contentBlocks";
import { render } from "@tests/helpers/render";

const blocks = fixture as ContentBlock[];

it("links a table marker to its matching footnote and back", async () => {
  const body = await render(ContentBlocks, {
    blocks: [
      {
        type: "table",
        id: "dimensions",
        columns: [{ key: "size", label: "Size" }],
        rows: [{ cells: ["12"] }],
      },
      {
        type: "footnote",
        id: "dimensions-note",
        reference: "1",
        text: "Measured from the project sketch.",
        targetId: "dimensions",
      },
    ],
  });
  const marker = body.querySelector("th .table-footnote");
  const mobileMarker = body.querySelector("dt .table-footnote");

  expect(marker).toHaveAttribute("href", "#dimensions-note");
  expect(marker).toHaveAccessibleName("Сноска 1");
  expect(marker).toHaveTextContent("1");
  expect(mobileMarker).toHaveAttribute("href", "#dimensions-note");
  expect(
    body.querySelector("#dimensions-note .footnote-backlink"),
  ).toHaveAttribute("href", "#dimensions");
});

it("assigns distinct anchors and field IDs to multiple article forms", async () => {
  const body = await render(ContentBlocks, {
    blocks: [
      {
        type: "order-form",
        formId: "led-letters",
        context: "service",
        category: "svetovye-bukvy",
      },
      {
        type: "order-form",
        formId: "led-letters",
        context: "service",
        category: "svetovye-bukvy",
      },
      {
        type: "order-form",
        formId: "general-inquiry",
        context: "service",
        category: "svetovye-bukvy",
      },
    ],
    context: {
      kind: "service",
      serviceId: "svetovye-bukvy",
      category: "svetovye-bukvy",
      published: true,
    },
  });

  const sections = Array.from(body.querySelectorAll(".inquiry-layout"));
  const ids = Array.from(
    body.querySelectorAll("[id]"),
    (element) => element.id,
  );

  expect(sections.map((section) => section.id)).toEqual([
    "order-form-1",
    "order-form-2",
    "order-form-3",
  ]);
  expect(body.querySelectorAll("form[data-led-letters]")).toHaveLength(2);
  expect(body.querySelectorAll("form[data-inquiry]")).toHaveLength(1);
  expect(new Set(ids).size).toBe(ids.length);
  expect(body.querySelector("#led-letters")).toBeNull();
});

it("does not render a project form on an unpublished page", async () => {
  const body = await render(ContentBlocks, {
    blocks: [
      {
        type: "order-form",
        formId: "general-inquiry",
        context: "project",
        category: "sample",
        status: "published",
      },
    ],
    context: {
      kind: "project",
      projectId: "synthetic-project-4",
      category: "sample",
      published: false,
    },
  });

  expect(body.querySelector("form")).toBeNull();
});

it("renders every block with semantic output and safe links", async () => {
  const body = await render(ContentBlocks, { blocks });

  expect(body.querySelector("h2.content-heading")).toHaveTextContent(
    "Fixture heading",
  );
  expect(getAllByRole(body, "list")).toHaveLength(5);
  expect(body.querySelector(".content-chart__legend")).toHaveTextContent(
    "Reach",
  );
  expect(
    getByRole(body, "table", { name: "Fixture comparison" }),
  ).toHaveTextContent("24");
  expect(getByRole(body, "img", { name: "Fixture image" })).toHaveAttribute(
    "alt",
    "Fixture image",
  );
  expect(body.querySelector(".content-chart")).toHaveTextContent("12 %");
  expect(body.querySelector("video")).toHaveAttribute("controls");
  expect(getByRole(body, "blockquote")).toHaveTextContent("A fixture quote.");
  expect(getByRole(body, "note")).toHaveTextContent("Fixture note.");
  expect(body.querySelector(".footnote-backlink")).toHaveAttribute(
    "href",
    "#intro",
  );
  expect(
    getByRole(body, "link", { name: "https://example.test/guide" }),
  ).toHaveAttribute("href", "https://example.test/guide");
  expect(body.querySelector('a[href^="javascript:"]')).toBeNull();
  expect(body.querySelector("form[data-inquiry]")).toBeInTheDocument();
  expect(body).toHaveTextContent("Fixture transcript");
  expect(body).toHaveTextContent("Fixture gallery");
});

it("keeps drafts out and discloses demo media in the stream", async () => {
  const gallery = blocks.find(
    (block): block is Extract<ContentBlock, { type: "image-gallery" }> =>
      block.type === "image-gallery",
  )!;
  const draftBlocks: ContentBlock[] = [
    { ...blocks[0], status: "draft" },
    {
      type: "table-of-contents",
      title: "Hidden contents",
      status: "draft",
    },
    {
      ...blocks.find((block) => block.type === "image")!,
      status: "draft",
    },
    {
      ...gallery,
      images: [
        { ...gallery.images[0], status: "draft" },
        { ...gallery.images[1], status: "draft" },
      ],
    },
  ];
  const body = await render(ContentBlocks, { blocks: draftBlocks });

  expect(queryByRole(body, "heading", { name: "Fixture heading" })).toBeNull();
  expect(body.querySelector('nav[aria-label="Hidden contents"]')).toBeNull();
  expect(body.querySelectorAll(".content-block")).toHaveLength(2);
  expect(body.querySelectorAll('img[alt="Two"]')).not.toHaveLength(0);
  expect(queryByRole(body, "img", { name: "One" })).toBeNull();
});

it("uses general inquiry when article ownership is absent", async () => {
  const specialized: ContentBlock = {
    type: "order-form",
    id: "specialized",
    formId: "led-letters",
    context: "project",
    category: "led-letters",
    status: "published",
  };
  const body = await render(ContentBlocks, {
    blocks: [specialized],
    context: {
      kind: "project",
      projectId: "synthetic-project-42",
      category: "other",
      published: true,
    },
  });

  expect(body.querySelector("form[data-inquiry]")).toBeInTheDocument();
  expect(body.querySelector("form[data-led-letters]")).toBeNull();
});

it("renders a nested table of contents with stable heading anchors", async () => {
  const body = await render(ContentBlocks, {
    blocks: [
      { type: "table-of-contents", title: "On this page" },
      { type: "heading", level: 2, text: "Overview" },
      { type: "heading", level: 3, text: "Details" },
      { type: "heading", level: 2, id: "contact", text: "Contact" },
    ],
  });
  expect(
    body.querySelector("nav[aria-label='On this page']"),
  ).toBeInTheDocument();
  expect(body.querySelectorAll("nav a")).toHaveLength(3);
  expect(body.querySelector("h2#overview")).toBeInTheDocument();
  expect(body.querySelector("h3#details")).toBeInTheDocument();
  expect(body.querySelector("h2#contact")).toBeInTheDocument();
});

it("keeps TOC order, explicit IDs, and a unique generated target", async () => {
  const body = await render(ContentBlocks, {
    blocks: [
      { type: "table-of-contents" },
      { type: "heading", level: 3, text: "Opening detail" },
      { type: "heading", level: 2, id: "overview", text: "Overview" },
      { type: "heading", level: 3, text: "Overview" },
      { type: "paragraph", id: "overview-2", paragraphs: ["Copy"] },
      { type: "heading", level: 2, text: "Overview" },
    ],
  });
  const links = Array.from(body.querySelectorAll("nav a"));
  expect(links.map((link) => link.textContent)).toEqual([
    "Opening detail",
    "Overview",
    "Overview",
    "Overview",
  ]);
  expect(links.map((link) => link.getAttribute("href"))).toEqual([
    "#opening-detail",
    "#overview",
    "#overview-3",
    "#overview-4",
  ]);
  expect(body.querySelectorAll("#overview-2")).toHaveLength(1);
  expect(body.querySelectorAll("#overview-3")).toHaveLength(1);
  expect(body.querySelectorAll("#overview-4")).toHaveLength(1);
});

it("omits the contents navigation without visible H2 or H3 headings", async () => {
  const body = await render(ContentBlocks, {
    blocks: [
      { type: "table-of-contents" },
      { type: "heading", level: 1, text: "Title" },
      { type: "heading", level: 4, text: "Subsection" },
      { type: "heading", level: 2, status: "draft", text: "Hidden" },
    ],
  });
  expect(body.querySelector("nav[aria-label='Содержание']")).toBeNull();
});

it("renders labelled callouts without adding headings to the contents", async () => {
  const variants = ["important", "tip", "warning", "takeaway"] as const;
  const body = await render(ContentBlocks, {
    blocks: [
      { type: "table-of-contents" },
      { type: "heading", level: 2, text: "Overview" },
      ...variants.map((variant) => ({
        type: "callout" as const,
        variant,
        text: "Thought",
      })),
    ],
  });
  expect(
    Array.from(body.querySelectorAll(".callout-label"), (item) =>
      item.textContent?.trim(),
    ),
  ).toEqual(["Важно", "Совет", "Внимание", "Главная мысль"]);
  expect(body.querySelectorAll("nav a")).toHaveLength(1);
  expect(body.querySelectorAll(".callout [aria-hidden=true]")).toHaveLength(4);
});
