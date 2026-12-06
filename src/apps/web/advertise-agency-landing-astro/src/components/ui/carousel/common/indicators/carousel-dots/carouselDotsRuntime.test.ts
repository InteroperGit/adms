// @vitest-environment jsdom
import { expect, it, vi } from "vitest";
import { createDotsIndicator } from "@/components/ui/carousel/common/indicators/carousel-dots/carouselDotsRuntime";

it("updates selection and removes its click handlers on cleanup", () => {
  const root = document.createElement("div");
  root.innerHTML =
    '<button data-index="0"></button><button data-index="1"></button>';
  const onSelect = vi.fn();
  const indicator = createDotsIndicator(root, {
    onSelect,
    onPauseChange: vi.fn(),
  });
  const buttons = root.querySelectorAll("button");
  indicator.setIndex(1, false);
  expect(buttons[1]).toHaveAttribute("aria-current", "true");
  buttons[0].click();
  expect(onSelect).toHaveBeenCalledWith(0);
  indicator.destroy();
  buttons[1].click();
  expect(onSelect).toHaveBeenCalledTimes(1);
});
