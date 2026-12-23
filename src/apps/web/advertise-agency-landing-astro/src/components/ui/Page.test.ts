// @vitest-environment node
import { expect, it } from "vitest";
import Page from "./Page.astro";
import { render } from "@tests/helpers/render";

it("renders a shared page container and its content", async () => {
  const body = await render(
    Page,
    {},
    { default: '<p id="content">Page content</p>' },
  );
  const page = body.querySelector(".page");

  expect(page).toHaveClass("site-container");
  expect(page?.querySelector("#content")).toHaveTextContent("Page content");
});

it("supports semantic tags without the site container", async () => {
  const body = await render(Page, {
    tag: "article",
    container: false,
  });
  const page = body.querySelector("article.page");

  expect(page).not.toBeNull();
  expect(page).not.toHaveClass("site-container");
});
