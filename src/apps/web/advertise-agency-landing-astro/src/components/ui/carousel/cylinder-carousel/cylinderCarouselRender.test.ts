// @vitest-environment jsdom
import { expect, it } from "vitest";
import { createSlideRenderer } from "@/components/ui/carousel/cylinder-carousel/cylinderCarouselRender";

it("renders the active slide and makes other slides inert", () => {
  const element = document.createElement("div");
  element.innerHTML = "<div></div><div></div>";
  const slides = Array.from(element.children) as HTMLElement[];
  const render = createSlideRenderer(element, slides);

  render(1, false);

  expect(slides[0].inert).toBe(true);
  expect(slides[0]).toHaveAttribute("aria-hidden", "true");
  expect(slides[1].inert).toBe(false);
  expect(slides[1]).toHaveAttribute("data-active", "true");
});
