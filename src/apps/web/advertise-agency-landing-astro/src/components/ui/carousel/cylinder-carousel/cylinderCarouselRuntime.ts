import {
  createIndicator,
  type CarouselIndicator,
} from "@/components/ui/carousel/common/indicators/indicatorRuntime";
import { createSlideRenderer } from "./cylinderCarouselRender";
import { createAutoplay } from "./cylinderCarouselAutoplay";
import { bindGestures } from "./cylinderCarouselGestures";

// Keep each slide node mounted while moving it around the active position.

const DEFAULT_INTERVAL_MS = 7000;
const MINIMUM_SLIDES = 2;
const TRANSITION_FALLBACK_MS = 460;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const CURRENT_TOKEN = "{current}";
const TOTAL_TOKEN = "{total}";

type Options = {
  autoplay: boolean;
  interval: number;
};

function initialize(element: HTMLElement): () => void {
  const slides = Array.from(
    element.querySelectorAll<HTMLElement>("[data-cylinder-slide]"),
  );
  const status = element.querySelector<HTMLElement>("[role=status]");
  const count = slides.length;
  const announcementTemplate =
    element.dataset.announcement || "Slide {current} of {total}";
  const options: Options = {
    autoplay: element.dataset.autoplay === "true",
    interval: Number(element.dataset.interval) || DEFAULT_INTERVAL_MS,
  };
  if (count < MINIMUM_SLIDES) {
    element
      .querySelector<HTMLElement>(".cylinder-controls")
      ?.setAttribute("hidden", "");
    return () => {};
  }

  const abort = new AbortController();
  const motion = window.matchMedia?.(REDUCED_MOTION_QUERY);
  let sizeObserver: ResizeObserver | undefined;
  let index = 0;
  let transitionTimer: ReturnType<typeof setTimeout> | undefined;
  let moving = false;
  let announceMove = false;
  let indicator: CarouselIndicator | null = null;

  const renderSlides = createSlideRenderer(element, slides);
  const render = (
    animate: boolean,
    dragOffset = 0,
    movement?: { previousIndex: number; direction: number },
  ) => renderSlides(index, animate, dragOffset, movement);

  const autoplay = createAutoplay(element, {
    enabled: options.autoplay,
    interval: options.interval,
    motion,
    isMoving: () => moving,
    onAdvance: () => move(1, false),
    onStart: (interval) => indicator?.start(interval),
    onStop: () => indicator?.stop(),
  });
  const { stop: clearTimer, schedule } = autoplay;
  const finish = () => {
    moving = false;
    clearTimeout(transitionTimer);
    render(false);
    if (announceMove && status) {
      status.textContent = announcementTemplate
        .replace(CURRENT_TOKEN, String(index + 1))
        .replace(TOTAL_TOKEN, String(count));
    }
    announceMove = false;
    schedule();
  };
  const move = (step: number, announce: boolean) => {
    if (moving) {
      return;
    }
    autoplay.reset();
    announceMove = announce;
    const previousIndex = index;
    index = (index + step + count) % count;
    indicator?.setIndex(
      index,
      previousIndex === count - 1 && index === 0 && step > 0,
    );
    moving = !motion?.matches && element.dataset.animation !== "false";
    const movement =
      moving && Math.abs(step) === 1
        ? { previousIndex, direction: Math.sign(step) }
        : undefined;
    render(moving, 0, movement);
    if (announce && status) {
      status.textContent = announcementTemplate
        .replace(CURRENT_TOKEN, String(index + 1))
        .replace(TOTAL_TOKEN, String(count));
    }
    if (moving) {
      transitionTimer = setTimeout(finish, TRANSITION_FALLBACK_MS);
    } else {
      schedule();
    }
  };

  element
    .querySelector<HTMLButtonElement>("[data-cylinder-prev]")
    ?.addEventListener("click", () => move(-1, true), { signal: abort.signal });
  element
    .querySelector<HTMLButtonElement>("[data-cylinder-next]")
    ?.addEventListener("click", () => move(1, true), { signal: abort.signal });
  indicator = createIndicator(element, {
    onSelect(target) {
      const forward = (target - index + count) % count;
      const backward = forward - count;
      move(Math.abs(forward) <= Math.abs(backward) ? forward : backward, true);
    },
    onPauseChange(nextPaused) {
      autoplay.setPaused(nextPaused);
    },
  });
  indicator?.setIndex(index, false);
  if (typeof ResizeObserver === "function") {
    sizeObserver = new ResizeObserver(() => render(false));
    sizeObserver.observe(element);
  }
  element.addEventListener(
    "keydown",
    (event: KeyboardEvent) => {
      if (element.dataset.manual !== "true") {
        return;
      }
      if (
        event.target instanceof Element &&
        event.target.closest("input,textarea,select,[contenteditable=true]")
      ) {
        return;
      }
      if (event.key === "ArrowLeft") {
        move(-1, true);
      }
      if (event.key === "ArrowRight") {
        move(1, true);
      }
    },
    { signal: abort.signal },
  );
  bindGestures(
    element,
    abort.signal,
    clearTimer,
    (offset) => {
      render(false, offset);
    },
    (step) => {
      if (step) {
        move(step, true);
      } else {
        render(true);
        schedule();
      }
    },
  );
  window.addEventListener("resize", () => render(false), {
    signal: abort.signal,
  });
  render(false);
  const controlContainer =
    element.querySelector<HTMLElement>(".cylinder-controls");
  if (controlContainer) {
    controlContainer.hidden = false;
  }
  element.dataset.ready = "true";
  schedule();
  return () => {
    abort.abort();
    sizeObserver?.disconnect();
    autoplay.destroy();
    indicator?.destroy();
    clearTimeout(transitionTimer);
    delete element.dataset.dragging;
    delete element.dataset.swiping;
  };
}

class CylinderCarouselElement extends HTMLElement {
  private cleanup?: () => void;
  connectedCallback() {
    this.cleanup ??= initialize(this);
  }
  disconnectedCallback() {
    this.cleanup?.();
    this.cleanup = undefined;
  }
}

if (!customElements.get("cylinder-carousel")) {
  customElements.define("cylinder-carousel", CylinderCarouselElement);
}

export {};
