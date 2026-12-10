// @vitest-environment node
import { expect, it } from "vitest";
import Component from "./InquiryAdvertisingTypeOption.astro";
import { render } from "@tests/helpers/render";

it("renders an unchecked option with its accessible name and submission label", async () => {
  const body = await render(Component, { id: "neon", label: "Neon" });
  const checkbox = body.querySelector('input[type="checkbox"]');

  expect(checkbox).toHaveAccessibleName("Neon");
  expect(checkbox).toHaveAttribute("value", "neon");
  expect(checkbox).toHaveAttribute("data-inquiry-type", "Neon");
  expect(checkbox).not.toBeChecked();
});
