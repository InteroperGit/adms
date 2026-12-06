// @vitest-environment jsdom
import { expect, it, vi } from "vitest";
import { createAutoplay } from "@/components/ui/carousel/cylinder-carousel/cylinderCarouselAutoplay";

it("pauses, resumes and cleans up autoplay", async () => {
  vi.useFakeTimers();
  const element = document.createElement("div");
  document.body.append(element);
  const onAdvance = vi.fn();
  const onStart = vi.fn();
  const onStop = vi.fn();
  const autoplay = createAutoplay(element, {
    enabled: true,
    interval: 1000,
    isMoving: () => false,
    onAdvance,
    onStart,
    onStop,
  });

  autoplay.schedule();
  autoplay.setPaused(true);
  await vi.advanceTimersByTimeAsync(1000);
  expect(onAdvance).not.toHaveBeenCalled();
  autoplay.setPaused(false);
  await vi.advanceTimersByTimeAsync(1000);
  expect(onAdvance).toHaveBeenCalledOnce();
  autoplay.schedule();
  element.dispatchEvent(new FocusEvent("focusout"));
  autoplay.destroy();
  await vi.advanceTimersByTimeAsync(1000);
  expect(onAdvance).toHaveBeenCalledOnce();
  expect(onStart).toHaveBeenCalledTimes(3);
  expect(onStop).toHaveBeenCalled();
  element.remove();
  vi.useRealTimers();
});

it("resumes while the playback button retains focus", async () => {
  vi.useFakeTimers();
  const element = document.createElement("div");
  element.innerHTML = "<button data-autoplay-toggle></button>";
  document.body.append(element);
  const onAdvance = vi.fn();
  const onStart = vi.fn();
  const autoplay = createAutoplay(element, {
    enabled: true,
    interval: 1000,
    isMoving: () => false,
    onAdvance,
    onStart,
    onStop: vi.fn(),
  });

  element.querySelector("button")!.focus();
  autoplay.setPaused(true);
  autoplay.setPaused(false);
  expect(onStart).toHaveBeenCalledOnce();
  await vi.advanceTimersByTimeAsync(1000);
  expect(onAdvance).toHaveBeenCalledOnce();

  autoplay.destroy();
  element.remove();
  vi.useRealTimers();
});

it("stops autoplay on a hidden page and restarts when visible", async () => {
  vi.useFakeTimers();
  let hidden = false;
  const visibility = vi
    .spyOn(document, "hidden", "get")
    .mockImplementation(() => hidden);
  const element = document.createElement("div");
  document.body.append(element);
  const onAdvance = vi.fn();
  const onStart = vi.fn();
  const onStop = vi.fn();
  const autoplay = createAutoplay(element, {
    enabled: true,
    interval: 1000,
    isMoving: () => false,
    onAdvance,
    onStart,
    onStop,
  });

  autoplay.schedule();
  await vi.advanceTimersByTimeAsync(500);
  hidden = true;
  document.dispatchEvent(new Event("visibilitychange"));
  expect(onStop).toHaveBeenCalledTimes(2);
  await vi.advanceTimersByTimeAsync(2000);
  expect(onAdvance).not.toHaveBeenCalled();
  hidden = false;
  document.dispatchEvent(new Event("visibilitychange"));
  expect(onStart).toHaveBeenCalledTimes(2);
  await vi.advanceTimersByTimeAsync(1000);
  expect(onAdvance).toHaveBeenCalledOnce();

  autoplay.destroy();
  element.remove();
  visibility.mockRestore();
  vi.useRealTimers();
});

it("starts and keeps advancing while the pointer is over the carousel", async () => {
  vi.useFakeTimers();
  const element = document.createElement("div");
  vi.spyOn(element, "matches").mockReturnValue(true);
  document.body.append(element);
  const onAdvance = vi.fn();
  const onStart = vi.fn();
  const autoplay = createAutoplay(element, {
    enabled: true,
    interval: 1000,
    isMoving: () => false,
    onAdvance,
    onStart,
    onStop: vi.fn(),
  });

  autoplay.schedule();
  element.dispatchEvent(new Event("pointerenter"));
  await vi.advanceTimersByTimeAsync(1000);
  expect(onStart).toHaveBeenCalledOnce();
  expect(onAdvance).toHaveBeenCalledOnce();

  autoplay.destroy();
  element.remove();
  vi.useRealTimers();
});

it("resumes after pointer focus but pauses for keyboard focus", async () => {
  vi.useFakeTimers();
  const element = document.createElement("div");
  element.tabIndex = 0;
  document.body.append(element);
  const focusVisible = vi.spyOn(element, "matches").mockReturnValue(false);
  const onAdvance = vi.fn();
  const autoplay = createAutoplay(element, {
    enabled: true,
    interval: 1000,
    isMoving: () => false,
    onAdvance,
    onStart: vi.fn(),
    onStop: vi.fn(),
  });

  element.focus();
  autoplay.schedule();
  await vi.advanceTimersByTimeAsync(1000);
  expect(onAdvance).toHaveBeenCalledOnce();
  autoplay.schedule();
  focusVisible.mockReturnValue(true);
  element.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
  await vi.advanceTimersByTimeAsync(1000);
  expect(onAdvance).toHaveBeenCalledOnce();

  autoplay.destroy();
  element.remove();
  vi.useRealTimers();
});
