// Verify the address component preserves its map link and accessible icon.
// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/site-shell/header/Address.astro";
import { render } from "@tests/helpers/render";

it("renders the address as a link to the contact section", async () => {
  const address = "Main Street, 1";
  const body = await render(Component, { address });
  const link = body.querySelector<HTMLAnchorElement>(".header-address-value");

  expect(link).toHaveAttribute("href", "/#contacts");
  expect(link).toHaveTextContent(address);
  expect(body.querySelector(".header-address-label")).toHaveTextContent(
    "Мы находимся",
  );
  const iconLink = body.querySelector<HTMLAnchorElement>(
    ".header-address-link",
  );
  expect(iconLink).toHaveAttribute("href", "/#contacts");
  expect(iconLink).toHaveAccessibleName("Перейти к контактам");
  expect(iconLink?.querySelector(".lucide-map-pin")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
});

it("renders the compact variant", async () => {
  const body = await render(Component, {
    address: "A very long address",
    variant: "compact",
  });
  expect(body.querySelector(".header-address")).toHaveClass("compact");
  expect(body.querySelectorAll('a[tabindex="0"]')).toHaveLength(2);
});
