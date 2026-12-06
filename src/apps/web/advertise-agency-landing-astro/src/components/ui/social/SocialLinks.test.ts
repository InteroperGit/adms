// Check reusable social links with caller-supplied data.
// @vitest-environment node
import { expect, it } from "vitest";
import { render } from "@tests/helpers/render";
import MaxIcon from "@/components/ui/social/MaxIcon.astro";
import Component from "@/components/ui/social/SocialLinks.astro";

it("renders labelled external links with decorative icons", async () => {
  const body = await render(Component, {
    label: "Community",
    links: [{ label: "Example", href: "https://example.com", icon: MaxIcon }],
    class: "custom-socials",
  });
  const list = body.querySelector('ul[aria-label="Community"]');
  const link = list?.querySelector('a[aria-label="Example"]');
  expect(list?.classList.contains("custom-socials")).toBe(true);
  expect(link?.getAttribute("href")).toBe("https://example.com");
  expect(link?.getAttribute("target")).toBe("_blank");
  expect(link?.getAttribute("rel")).toBe("noopener noreferrer");
  expect(link?.querySelector("img")).toHaveAttribute("alt", "");
  expect(link?.querySelector("img")).toHaveAttribute(
    "src",
    "/icons/social/max.svg",
  );
});
