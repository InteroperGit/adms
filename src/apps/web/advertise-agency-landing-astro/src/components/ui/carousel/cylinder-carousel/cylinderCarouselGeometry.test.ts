// @vitest-environment jsdom
import { expect, it } from "vitest";
import { calculateGeometry } from "@/components/ui/carousel/cylinder-carousel/cylinderCarouselGeometry";

it("calculates preview widths and cyclic offsets at viewport boundaries", () => {
  const element = document.createElement("div");
  element.dataset.preview = "true";
  element.dataset.previewBelow = "835";
  element.dataset.peek = "10";
  element.getBoundingClientRect = () => ({ width: 300 }) as DOMRect;
  Object.defineProperty(window, "innerWidth", {
    value: 835,
    configurable: true,
  });
  const geometry = calculateGeometry(element, 3);
  expect(geometry.slideWidth).toBe(224);
  expect(geometry.offsetFrom(2, 0)).toBe(-1);
  expect(calculateGeometry(element, 2).offsetFrom(1, 0)).toBe(1);
  Object.defineProperty(window, "innerWidth", {
    value: 834,
    configurable: true,
  });
  expect(calculateGeometry(element, 3).slideWidth).toBe(300);
});
