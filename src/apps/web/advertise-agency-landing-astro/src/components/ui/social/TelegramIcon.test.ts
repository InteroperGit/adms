// Verify the decorative social mark and its requested size.
// @vitest-environment node
import { expect, it } from "vitest";
import { render } from "@tests/helpers/render";
import Icon from "@/components/ui/social/TelegramIcon.astro";

it("renders the shared decorative asset at the requested size", async () => {
  const body = await render(Icon, { size: 56 });
  const icon = body.querySelector("img");
  expect(icon).toHaveAttribute("src", "/icons/social/telegram.svg");
  expect(icon).toHaveAttribute("alt", "");
  expect(icon).toHaveAttribute("width", "56");
  expect(icon).toHaveAttribute("height", "56");
});
