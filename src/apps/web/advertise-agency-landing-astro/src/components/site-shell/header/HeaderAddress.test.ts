// Verify the address component preserves its map link and accessible icon.
// @vitest-environment node
import { expect, it } from "vitest";
import Component from "./HeaderAddress.astro";
import { render } from "../../../../tests/helpers/render";

it("renders the address as a link to the contact section", async () => {
  const address = "Main Street, 1";
  const body = await render(Component, { address });
  const link = body.querySelector<HTMLAnchorElement>(".header-address-value");

  expect(link).toHaveAttribute("href", "/#contacts");
  expect(link).toHaveTextContent(address);
  expect(body.querySelector(".header-address-label")).toHaveTextContent(
    "Мы находимся",
  );
  expect(link?.querySelector(".header-address-icon")).not.toBeNull();
  expect(link?.querySelector(".header-address-icon svg")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  expect(link).toHaveTextContent("Мы находимся");
  expect(link?.querySelector(".header-address-icon")).not.toBeNull();
  expect(link?.querySelector(".header-address-icon svg")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  expect(link?.querySelector(".lucide-map-pin")).not.toBeNull();
});
