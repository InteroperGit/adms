import type {
  CarouselIndicator,
  IndicatorCallbacks,
} from "@/components/ui/carousel/common/indicators/indicatorRuntime";

// Own the marker listeners and selected state for one indicator instance.
export function createDotsIndicator(
  root: HTMLElement,
  callbacks: IndicatorCallbacks,
): CarouselIndicator {
  const abort = new AbortController();
  const positions = [...root.querySelectorAll<HTMLElement>("[data-index]")];
  positions.forEach((position) => {
    if (position instanceof HTMLButtonElement) {
      position.addEventListener(
        "click",
        () => callbacks.onSelect(Number(position.dataset.index)),
        { signal: abort.signal },
      );
    }
  });
  return {
    setIndex(index) {
      positions.forEach((position, positionIndex) => {
        if (positionIndex === index) {
          position.setAttribute("aria-current", "true");
        } else {
          position.removeAttribute("aria-current");
        }
      });
    },
    start() {},
    stop() {},
    destroy() {
      abort.abort();
    },
  };
}
