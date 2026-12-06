// Check supplied navigation links and the empty disclosure case.
// @vitest-environment node
import { expect, it } from "vitest";
import { render } from "@tests/helpers/render";
import Component from "@/components/site-shell/footer/FooterNavigationGroup.astro";

it("renders the supplied title and links", async () => {
  const body = await render(Component, {
    title: "Example",
    links: [{ label: "Destination", href: "/example" }],
  });
  expect(
    body.querySelector('nav[aria-label="Example"] a')?.getAttribute("href"),
  ).toBe("/example");
  expect(body.querySelector("details")?.open).toBe(false);
});

it("renders no links for an empty list", async () => {
  const body = await render(Component, { title: "Empty", links: [] });
  expect(body.querySelectorAll("nav a")).toHaveLength(0);
});
