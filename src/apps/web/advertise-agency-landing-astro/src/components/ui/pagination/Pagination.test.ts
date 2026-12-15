// Verify generic pagination links, accessible names, and disabled boundaries.
// @vitest-environment node
import { expect, it } from "vitest";
import { render } from "@tests/helpers/render";
import { getPaginationItems } from "@/components/ui/pagination/pagination";
import Component from "@/components/ui/pagination/Pagination.astro";

const labels = {
  paginationFirst: "Первая страница",
  paginationLast: "Последняя страница",
  paginationPage: "Страница {page}",
};

it.each([
  { total: 1, current: 1, expected: [] },
  { total: 7, current: 4, expected: [1, 2, 3, 4, 5, 6, 7] },
  { total: 10, current: 1, expected: [1, 2, 3, 4, 5, "ellipsis", 10] },
  {
    total: 10,
    current: 5,
    expected: [1, "ellipsis", 4, 5, 6, "ellipsis", 10],
  },
  { total: 10, current: 10, expected: [1, "ellipsis", 6, 7, 8, 9, 10] },
])(
  "builds a page window for $current of $total",
  ({ total, current, expected }) => {
    expect(getPaginationItems(total, current)).toEqual(expected);
  },
);

it("renders accessible links from the supplied route builder", async () => {
  const body = await render(Component, {
    currentPage: 2,
    labels: { ...labels, pagination: "Article pages" },
    pageCount: 4,
    pageHref: (page: number) => `/articles/page/${page}/?topic=design#list`,
  });
  const nav = body.querySelector("nav");

  expect(nav).toHaveAttribute("aria-label", "Article pages");
  expect(nav).toHaveAttribute("data-pagination-page", "Страница {page}");
  expect(nav?.querySelector('[data-catalog-page="1"]')).toHaveAttribute(
    "aria-label",
    "Первая страница",
  );
  expect(nav?.querySelector('[data-catalog-page="2"]')).toHaveAttribute(
    "aria-label",
    "Страница 2",
  );
  expect(nav?.querySelector('[data-catalog-page="4"]')).toHaveAttribute(
    "aria-label",
    "Последняя страница",
  );
  expect(nav?.querySelector("[data-catalog-page-count]")).toHaveTextContent(
    "2 из 4",
  );
  expect(nav?.querySelector('[aria-current="page"]')).toHaveTextContent("2");
  expect(nav?.querySelector('[aria-label="Назад"]')).toHaveAttribute(
    "href",
    "/articles/page/1/?topic=design#list",
  );
  expect(nav?.querySelector('[aria-label="Вперёд"]')).toHaveAttribute(
    "href",
    "/articles/page/3/?topic=design#list",
  );
});

it.each([
  [1, "Назад"],
  [3, "Вперёд"],
])("disables the edge control on page %s", async (currentPage, label) => {
  const body = await render(Component, {
    currentPage,
    labels: { ...labels, pagination: "Project pages" },
    pageCount: 3,
    pageHref: (page: number) => `/projects/page/${page}/`,
  });
  const edge = body.querySelector(`[aria-label="${label}"]`);
  expect(edge).not.toHaveAttribute("href");
  expect(edge).toHaveAttribute("aria-disabled", "true");
  expect(edge).toHaveAttribute("tabindex", "-1");
});

it.each([0, 1])("hides navigation for %s pages", async (pageCount) => {
  const body = await render(Component, {
    currentPage: 1,
    labels: { ...labels, pagination: "Project pages" },
    pageCount,
    pageHref: (page: number) => `/projects/page/${page}/`,
  });
  expect(body.querySelector("nav")).toHaveAttribute("hidden");
});

it("renders the shortened window for page 6 of 20", async () => {
  const body = await render(Component, {
    currentPage: 6,
    labels: { ...labels, pagination: "Project pages" },
    pageCount: 20,
    pageHref: (page: number) => `/projects/page/${page}/`,
  });
  const pages = body.querySelector("[data-catalog-pages]")!;
  expect([...pages.children].map((item) => item.textContent?.trim())).toEqual([
    "1",
    "…",
    "5",
    "6",
    "7",
    "…",
    "20",
  ]);
  expect(pages.querySelectorAll('span[aria-hidden="true"]')).toHaveLength(2);
});
