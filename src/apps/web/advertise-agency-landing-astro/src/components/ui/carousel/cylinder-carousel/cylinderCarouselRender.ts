import { calculateGeometry } from "./cylinderCarouselGeometry";

const MINIMUM_SLIDES = 2;
const TRANSITION_DURATION_MS = 420;
const TRANSITION_TIMING = "cubic-bezier(0.22, 0.61, 0.36, 1)";
const TRANSITION_STYLE =
  "transform " + TRANSITION_DURATION_MS + "ms " + TRANSITION_TIMING;

export function createSlideRenderer(
  element: HTMLElement,
  slides: HTMLElement[],
) {
  return (
    index: number,
    animate: boolean,
    dragOffset = 0,
    movement?: { previousIndex: number; direction: number },
  ) => {
    const { preview, showBoth, gap, side, slideWidth, offsetFrom } =
      calculateGeometry(element, slides.length);

    slides.forEach((slide, itemIndex) => {
      let offset = offsetFrom(itemIndex, index);
      if (movement && slides.length > MINIMUM_SLIDES) {
        offset =
          offsetFrom(itemIndex, movement.previousIndex) - movement.direction;
      }
      const visible =
        !preview ||
        offset === 0 ||
        (showBoth ? Math.abs(offset) === 1 : offset === 1);
      slide.dataset.active = itemIndex === index ? "true" : "false";
      slide.dataset.previewVisible = String(visible);
      slide.setAttribute("aria-hidden", String(itemIndex !== index));
      slide.inert = itemIndex !== index;
      slide.style.width = `${slideWidth}px`;
      const basePosition = offset * (slideWidth + gap);
      const position = preview ? basePosition + side : basePosition;
      slide.style.transform =
        "translateX(calc(" + position + "px + " + dragOffset + "px))";
      slide.style.transition = animate ? TRANSITION_STYLE : "none";
    });
  };
}
