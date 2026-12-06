// Check legal destinations and the cookie settings action.
// @vitest-environment node
import { expect, it } from "vitest";
import { site } from "@/content/site";
import { render } from "@tests/helpers/render";
import Component from "@/components/site-shell/footer/FooterLegal.astro";

it("renders legal links, sitemap and cookie settings", async () => {
  const body = await render(Component);
  expect(body.querySelectorAll("nav a")).toHaveLength(site.legal.length + 1);
  expect(body.querySelector('a[href="/sitemap.xml"]')).not.toBeNull();
  expect(body.querySelector("[data-cookie-settings-trigger]")).not.toBeNull();
  expect(body.textContent).toContain(site.footer.copyright);
});
