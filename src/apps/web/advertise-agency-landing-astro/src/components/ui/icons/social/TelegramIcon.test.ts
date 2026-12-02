// Verify the decorative social mark and its requested size.
// @vitest-environment node
import { expect, it } from "vitest";
import { render } from "../../../../../tests/helpers/render";
import Icon from "./TelegramIcon.astro";

it("renders a decorative mark at the requested size", async () => {
  const body = await render(Icon, { size: 56 });
  const icon = body.querySelector("svg");
  expect(icon).toHaveAttribute("data-social-icon", "telegram");
  expect(icon).toHaveAttribute("aria-hidden", "true");
  expect(icon).toHaveAttribute("width", "56");
  expect(icon).toHaveAttribute("height", "56");
});

it("keeps gradient references unique across instances", async () => {
  const first = await render(Icon);
  const second = await render(Icon);
  const firstId = first.querySelector("linearGradient")?.id;
  const secondId = second.querySelector("linearGradient")?.id;
  expect(firstId).toBeTruthy();
  expect(secondId).toBeTruthy();
  expect(firstId).not.toBe(secondId);
});
