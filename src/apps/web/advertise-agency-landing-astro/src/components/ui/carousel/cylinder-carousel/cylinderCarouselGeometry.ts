const MINIMUM_SLIDES = 2;
const DEFAULT_GAP_PX = 16;
const MAX_PEEK_PERCENT = 45;
const PERCENT_SCALE = 100;
const HALF = 2;

// Calculate carousel geometry independently of slide DOM updates.
export function calculateGeometry(element: HTMLElement, count: number) {
  const breakpoint = Number(element.dataset.previewBelow) || 0;
  const preview =
    element.dataset.preview === "true" &&
    (!breakpoint || window.innerWidth >= breakpoint);
  const showBoth = count > MINIMUM_SLIDES;
  const configuredGap = Number.parseFloat(
    getComputedStyle(element).getPropertyValue("--cylinder-gap"),
  );
  const gap = Number.isFinite(configuredGap) ? configuredGap : DEFAULT_GAP_PX;
  const width = element.getBoundingClientRect().width;
  const peek = Math.max(
    0,
    Math.min(MAX_PEEK_PERCENT, Number(element.dataset.peek) || 0),
  );
  const side = (width * peek) / PERCENT_SCALE;
  const slideWidth = preview ? width - HALF * side - gap : width;

  const offsetFrom = (itemIndex: number, activeIndex: number) => {
    let offset = (itemIndex - activeIndex + count) % count;
    if (offset > count / HALF) {
      offset -= count;
    }
    if (count === MINIMUM_SLIDES && offset < 0) {
      offset = 1;
    }
    return offset;
  };

  return { preview, showBoth, gap, side, slideWidth, offsetFrom };
}
