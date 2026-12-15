// Verify the shared page's default and numbered document titles.
// @vitest-environment node
import { expect, it } from "vitest";
import Component from "./ProjectCatalogPage.astro";
import { siteSettings } from "@/content/settings/site";
import { renderDocument } from "@tests/helpers/render";

it("adds a suffix only to numbered catalog titles", async () => {
  const first = await renderDocument(Component);
  const second = await renderDocument(Component, {
    props: { currentPage: 2 },
  });

  expect(first.title).not.toMatch(/ — страница \d+$/);
  expect(second.title).toBe(`${first.title} — страница 2`);
  expect(second.querySelector("h1")?.textContent).toBe(
    first.querySelector("h1")?.textContent,
  );
});

it("uses the configured home breadcrumb", async () => {
  const original = siteSettings.breadcrumbs.home.href;
  siteSettings.breadcrumbs.home.href = "/custom-home/";
  try {
    const document = await renderDocument(Component);
    expect(
      document.querySelector("nav a[href='/custom-home/']"),
    ).toHaveTextContent(siteSettings.breadcrumbs.home.label);
  } finally {
    siteSettings.breadcrumbs.home.href = original;
  }
});
