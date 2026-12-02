// Verify the decorative social mark and its requested size.
// @vitest-environment node
import { expect, it } from "vitest";
import { render } from "../../../../../tests/helpers/render";
import Icon from "./VkIcon.astro";

it("renders a decorative mark at the requested size", async () => {
  const body = await render(Icon, { size: 56 });
  const icon = body.querySelector("svg");
  expect(icon).toHaveAttribute("data-social-icon", "vk");
  expect(icon).toHaveAttribute("aria-hidden", "true");
  expect(icon).toHaveAttribute("width", "56");
  expect(icon).toHaveAttribute("height", "56");
});
