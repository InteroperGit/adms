// Check the brand and social destinations rendered by the footer.
// @vitest-environment node
import { expect, it } from "vitest";
import { site } from "@/content/site";
import { render } from "@tests/helpers/render";
import Component from "@/components/site-shell/footer/FooterBrand.astro";

it("renders the configured brand and social links", async () => {
  const body = await render(Component);
  expect(body.textContent).toContain(site.footer.description);
  expect(body.querySelector(".footer-brand")?.getAttribute("href")).toBe("/");
  expect(body.querySelectorAll(".footer-socials a")).toHaveLength(3);
});
