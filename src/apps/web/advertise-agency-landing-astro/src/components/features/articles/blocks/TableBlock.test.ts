// @vitest-environment node
// Tables retain headers and a labelled keyboard-scroll region.
import { expect, it } from "vitest";
import TableBlock from "@/components/features/articles/blocks/TableBlock.astro";
import { render } from "@tests/helpers/render";

it("renders captioned columns and row values", async () => {
  const body = await render(TableBlock, {
    block: {
      type: "table",
      status: "published" as const,
      caption: "Comparison",
      columns: [
        { key: "name", label: "Name" },
        { key: "value", label: "Value" },
      ],
      rows: [{ cells: ["A", "12"] }],
    },
  });
  expect(body.querySelector("table")).toHaveAccessibleName("Comparison");
  expect(body.querySelectorAll("th")).toHaveLength(2);
  expect(body.querySelector("tbody")).toHaveTextContent("12");
});

it("renders an optional source link beside table data", async () => {
  const body = await render(TableBlock, {
    block: {
      type: "table",
      status: "published" as const,
      columns: [{ key: "value", label: "Value, units" }],
      rows: [{ cells: ["12"] }],
      source: { label: "Report", url: "https://example.com/report" },
    },
  });
  expect(body.querySelector(".article-source a")).toHaveAttribute(
    "href",
    "https://example.com/report",
  );
});

it("keeps empty cells, numeric labels and escaped values", async () => {
  const body = await render(TableBlock, {
    block: {
      type: "table",
      status: "published" as const,
      caption: "",
      columns: [
        { key: "name", label: "Name" },
        { key: "value", label: "Value" },
      ],
      rows: [{ cells: ["<b>A</b>", "12"] }, { cells: ["", "13"] }],
    },
  });
  expect(body.querySelector("caption")).toBeNull();
  expect(body.querySelectorAll("tbody tr")).toHaveLength(2);
  expect(body.querySelectorAll("th.numeric")).toHaveLength(1);
  expect(body.querySelector(".table-scroll")).toHaveAccessibleName(
    "Name, Value",
  );
  expect(body.querySelector(".table-stack")).toHaveTextContent("<b>A</b>");
  expect(body.querySelector(".scroll-hint")).toBeInTheDocument();
  expect(body.querySelector("b")).toBeNull();
  expect(body.querySelectorAll("td")).toHaveLength(4);
  expect(body.querySelectorAll("td")[2]).toHaveTextContent("");
});

it("renders row indicators, prices and one note per layout", async () => {
  const body = await render(TableBlock, {
    block: {
      type: "table",
      status: "published" as const,
      columns: [
        { key: "name", label: "Name" },
        { key: "value", label: "Value" },
      ],
      rows: [
        { cells: ["Support", "Included"], indicators: [null, "yes"] },
        { cells: ["Price", "100"], variant: "price" },
      ],
    },
    footnote: { reference: "*", href: "#note" },
  });

  for (const layout of ["table", ".table-stack"]) {
    expect(body.querySelector(`${layout} .indicator.yes`)).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(body.querySelector(`${layout} .price`)).toHaveTextContent("100");
    expect(body.querySelectorAll(`${layout} a[href="#note"]`)).toHaveLength(1);
  }
  expect(body.querySelector('thead a[href="#note"]')).toBeNull();
});

it("supports a table-only mobile layout and a footnote in the heading", async () => {
  const body = await render(TableBlock, {
    block: {
      type: "table",
      status: "published" as const,
      caption: "Pricing",
      mobileLayout: "table",
      columns: [
        { key: "name", label: "Name" },
        { key: "cost", label: "Cost" },
      ],
      rows: [{ cells: ["Plan", "100"] }],
    },
    footnote: { reference: "1", href: "#note" },
  });

  expect(body.querySelector(".table-stack")).toBeNull();
  expect(body.querySelector(".mobile-caption")).toHaveTextContent("Pricing");
  expect(body.querySelector('thead a[href="#note"]')).toHaveAttribute(
    "aria-label",
    "Сноска 1",
  );
});
