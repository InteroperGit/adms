// @vitest-environment node
// Native navigation remains semantic and usable without browser scripting.
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import TableOfContentsBlock from "@/components/features/articles/blocks/TableOfContentsBlock.astro";
import { render } from "@tests/helpers/render";

it("renders an h2 title, nested links, and keyboard targets", async () => {
  const body = await render(TableOfContentsBlock, {
    headings: [
      {
        type: "heading",
        status: "published" as const,
        level: 3,
        text: "Before",
        anchor: "before",
      },
      {
        type: "heading",
        status: "published" as const,
        level: 2,
        text: "Section",
        anchor: "section",
      },
      {
        type: "heading",
        status: "published" as const,
        level: 3,
        text: "Detail",
        anchor: "detail",
        parent: "section",
      },
    ],
  });

  expect(
    getByRole(body, "heading", { level: 2, name: "Содержание" }),
  ).toBeInTheDocument();
  expect(
    getByRole(body, "navigation", { name: "Содержание" }),
  ).toBeInTheDocument();
  expect(body.querySelectorAll("ol")).toHaveLength(2);
  expect(body.querySelector('a[href="#detail"]')).toHaveTextContent("Detail");
  expect(body.querySelector('a[href="#before"]')).toBeInTheDocument();
});

it("uses a custom title and omits empty navigation", async () => {
  const titled = await render(TableOfContentsBlock, {
    title: "On this page",
    headings: [
      {
        type: "heading",
        status: "published" as const,
        level: 2,
        text: "Start",
        anchor: "start",
      },
    ],
  });
  expect(
    getByRole(titled, "heading", { level: 2, name: "On this page" }),
  ).toBeInTheDocument();

  const empty = await render(TableOfContentsBlock, { headings: [] });
  expect(empty.querySelector("nav")).toBeNull();
});
