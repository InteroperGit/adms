// @vitest-environment jsdom
import { expect, it, vi } from "vitest";
import { createIndicator } from "@/components/ui/carousel/common/indicators/indicatorRuntime";

it("selects the registered implementation or returns null", () => {
  const root = document.createElement("div");
  const callbacks = { onSelect: vi.fn(), onPauseChange: vi.fn() };
  expect(createIndicator(root, callbacks)).toBeNull();
  root.innerHTML = '<div data-carousel-indicator="dots"></div>';
  expect(createIndicator(root, callbacks)).not.toBeNull();
  root.innerHTML = '<div data-carousel-indicator="status"></div>';
  expect(createIndicator(root, callbacks)).not.toBeNull();
});
