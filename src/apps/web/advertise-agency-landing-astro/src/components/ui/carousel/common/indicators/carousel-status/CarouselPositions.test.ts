// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/ui/carousel/common/indicators/carousel-status/CarouselPositions.astro";
import { render } from "@tests/helpers/render";

const props = { count: 3, slideLabel: "Slide", groupLabel: "Slides" };

it("renders named controls for each position", async () => {
  const body = await render(Component, { ...props, manualNavigation: true });
  expect(body.querySelector("[role=group]")).toHaveAttribute(
    "aria-label",
    "Slides",
  );
  const buttons = body.querySelectorAll("button[data-index]");
  expect(buttons).toHaveLength(3);
  expect(buttons[2]).toHaveAttribute("aria-label", "Slide 3");
  expect(buttons[0]).toHaveAttribute("aria-current", "true");
});

it("renders passive positions outside the focus order", async () => {
  const body = await render(Component, { ...props, manualNavigation: false });
  expect(body.querySelectorAll("[data-index][aria-hidden=true]")).toHaveLength(
    3,
  );
  expect(body.querySelector("button")).toBeNull();
});
