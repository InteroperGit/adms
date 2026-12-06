// @vitest-environment jsdom
import { expect, it, vi } from "vitest";
import { createStatusIndicator } from "@/components/ui/carousel/common/indicators/carousel-status/carouselStatusRuntime";

it("synchronizes status, playback, animation and cleanup", () => {
  const root = document.createElement("div");
  root.innerHTML = `<button data-index="0"></button><button data-index="1"></button>
    <span data-status-current></span><span data-status-progress></span>
    <button data-autoplay-toggle><span data-pause-icon></span><span data-play-icon hidden></span></button>
    <svg class="carousel-progress-ring"><circle></circle></svg>`;
  const animation = {
    pause: vi.fn(),
    play: vi.fn(),
    cancel: vi.fn(),
    onfinish: vi.fn(),
    startTime: null as number | null,
  };
  const timeline = { currentTime: 123 };
  Object.defineProperty(document, "timeline", {
    configurable: true,
    value: timeline,
  });
  const ring = root.querySelector("circle")!;
  ring.animate = vi.fn().mockReturnValue(animation);
  const onPauseChange = vi.fn();
  const indicator = createStatusIndicator(root, {
    onSelect: vi.fn(),
    onPauseChange,
  });
  indicator.setIndex(1, false);
  expect(root.querySelector("[data-status-current]")).toHaveTextContent("2");
  expect(
    root
      .querySelector<HTMLElement>("[data-status-progress]")!
      .style.getPropertyValue("--progress"),
  ).toBe("100%");
  indicator.setIndex(0, true);
  expect(
    root.querySelector<HTMLElement>("[data-status-progress]")!.style.transition,
  ).toBe("none");
  const toggle = root.querySelector<HTMLButtonElement>(
    "[data-autoplay-toggle]",
  )!;
  toggle.click();
  expect(onPauseChange).toHaveBeenCalledWith(true);
  expect(toggle).toHaveAttribute("aria-label", "Возобновить автопрокрутку");
  indicator.start(1000);
  expect(animation.startTime).toBe(123);
  expect(ring.animate).toHaveBeenCalledWith(
    expect.any(Array),
    expect.objectContaining({ duration: 1000, easing: "linear" }),
  );
  indicator.stop();
  expect(animation.pause).toHaveBeenCalled();
  indicator.start(1000);
  expect(animation.play).toHaveBeenCalledOnce();
  expect(ring.animate).toHaveBeenCalledOnce();
  animation.onfinish();
  expect(animation.cancel).toHaveBeenCalled();
  indicator.start(1000);
  indicator.setIndex(1, false);
  expect(animation.cancel).toHaveBeenCalledTimes(2);
  indicator.start(1000);
  indicator.destroy();
  expect(animation.cancel).toHaveBeenCalled();
  toggle.click();
  expect(onPauseChange).toHaveBeenCalledTimes(1);
  delete (document as unknown as { timeline?: unknown }).timeline;
});
