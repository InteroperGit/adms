import type {
  CarouselIndicator,
  IndicatorCallbacks,
} from "@/components/ui/carousel/common/indicators/indicatorRuntime";
import { createDotsIndicator } from "@/components/ui/carousel/common/indicators/carousel-dots/carouselDotsRuntime";

// Display timer and selection state supplied by the owning carousel.
export function createStatusIndicator(
  root: HTMLElement,
  callbacks: IndicatorCallbacks,
): CarouselIndicator {
  const positions = createDotsIndicator(root, callbacks);
  const count = root.querySelectorAll("[data-index]").length;
  const progress = root.querySelector<HTMLElement>("[data-status-progress]");
  const current = root.querySelector<HTMLElement>("[data-status-current]");
  const ring = root.querySelector<SVGCircleElement>(
    ".carousel-progress-ring circle",
  );
  const toggle = root.querySelector<HTMLButtonElement>(
    "[data-autoplay-toggle]",
  );
  const abort = new AbortController();
  let animation: Animation | undefined;
  let paused = false;

  toggle?.addEventListener(
    "click",
    () => {
      paused = !paused;
      toggle.setAttribute(
        "aria-label",
        paused ? "Возобновить автопрокрутку" : "Приостановить автопрокрутку",
      );
      const pauseIcon = toggle.querySelector<HTMLElement>("[data-pause-icon]");
      const playIcon = toggle.querySelector<HTMLElement>("[data-play-icon]");
      if (pauseIcon) {
        pauseIcon.hidden = paused;
      }
      if (playIcon) {
        playIcon.hidden = !paused;
      }
      callbacks.onPauseChange(paused);
    },
    { signal: abort.signal },
  );

  return {
    setIndex(index, wrappedToFirst) {
      animation?.cancel();
      animation = undefined;
      positions.setIndex(index, wrappedToFirst);
      if (current) {
        current.textContent = String(index + 1);
      }
      if (progress && count) {
        progress.style.transition = wrappedToFirst ? "none" : "";
        progress.style.setProperty(
          "--progress",
          `${((index + 1) / count) * 100}%`,
        );
      }
    },
    start(intervalMs) {
      if (animation) {
        animation.play();
        return;
      }
      if (ring && typeof ring.animate === "function") {
        animation = ring.animate(
          [{ strokeDashoffset: "1" }, { strokeDashoffset: "0" }],
          { duration: intervalMs, easing: "linear", fill: "forwards" },
        );
        // Start on the current timeline instead of waiting for the next frame.
        if (document.timeline?.currentTime != null) {
          animation.startTime = document.timeline.currentTime;
        }
        const currentAnimation = animation;
        currentAnimation.onfinish = () => {
          currentAnimation.cancel();
          if (animation === currentAnimation) {
            animation = undefined;
          }
        };
      }
    },
    stop() {
      animation?.pause();
    },
    destroy() {
      abort.abort();
      positions.destroy();
      animation?.cancel();
    },
  };
}
