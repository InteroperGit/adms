// @vitest-environment node
import { expect, it } from "vitest";
import ContentPage from "./ContentPage.astro";
import { render } from "@tests/helpers/render";

const props = {
  breadcrumbs: [{ label: "Home", href: "/" }],
  current: "Current page",
  title: "Page title",
  subtitle: "Page subtitle",
};

it("renders breadcrumbs, heading and content in order", async () => {
  const body = await render(
    ContentPage,
    {
      ...props,
    },
    {
      default: '<p id="content">Page content</p>',
    },
  );
  const page = body.querySelector(".page");

  expect([...page!.children].map((element) => element.tagName)).toEqual([
    "NAV",
    "HEADER",
    "P",
  ]);
  expect(page?.querySelector("h1")).toHaveTextContent("Page title");
  expect(page?.querySelector(".page-subtitle")).toHaveTextContent(
    "Page subtitle",
  );
});

it("supports article content and named heading content", async () => {
  const body = await render(
    ContentPage,
    {
      ...props,
      contentTag: "article",
    },
    {
      default: '<p id="content">Article body</p>',
      heading: '<p id="notice">Draft notice</p>',
    },
  );
  const article = body.querySelector("article.page");

  expect(article?.querySelector("#notice")).toHaveTextContent("Draft notice");
  expect(article?.querySelector("#content")).toHaveTextContent("Article body");
});
