import { createDotsIndicator } from "./carousel-dots/carouselDotsRuntime";
import { createStatusIndicator } from "./carousel-status/carouselStatusRuntime";

export interface CarouselIndicator {
  setIndex(index: number, wrappedToFirst: boolean): void;
  start(intervalMs: number): void;
  stop(): void;
  destroy(): void;
}

export interface IndicatorCallbacks {
  onSelect(index: number): void;
  onPauseChange(paused: boolean): void;
}

// Keep carousel runtimes independent of individual indicator implementations.
export function createIndicator(
  container: HTMLElement,
  callbacks: IndicatorCallbacks,
): CarouselIndicator | null {
  const root = container.querySelector<HTMLElement>(
    "[data-carousel-indicator]",
  );
  if (root?.dataset.carouselIndicator === "dots") {
    return createDotsIndicator(root, callbacks);
  }
  if (root?.dataset.carouselIndicator === "status") {
    return createStatusIndicator(root, callbacks);
  }
  return null;
}
