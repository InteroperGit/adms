type AutoplayOptions = {
  enabled: boolean;
  interval: number;
  motion?: MediaQueryList;
  isMoving(): boolean;
  onAdvance(): void;
  onStart(interval: number): void;
  onStop(): void;
};

export function createAutoplay(element: HTMLElement, options: AutoplayOptions) {
  const abort = new AbortController();
  let inViewport =
    !options.enabled || typeof IntersectionObserver !== "function";
  let paused = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let remaining = options.interval;
  let deadline = 0;
  let focusTimer: ReturnType<typeof setTimeout> | undefined;
  let observer: IntersectionObserver | undefined;

  const stop = () => {
    if (timer !== undefined) {
      remaining = Math.max(0, deadline - Date.now());
    }
    clearTimeout(timer);
    timer = undefined;
    options.onStop();
  };
  const schedule = () => {
    stop();
    const focused = document.activeElement;
    const hasKeyboardFocus =
      focused === element
        ? element.matches(":focus-visible")
        : element.contains(focused) &&
          !focused?.matches("[data-autoplay-toggle]");
    const shouldPause =
      !element.isConnected ||
      !options.enabled ||
      paused ||
      !inViewport ||
      options.motion?.matches ||
      document.hidden ||
      hasKeyboardFocus ||
      options.isMoving();
    if (shouldPause) {
      return;
    }
    options.onStart(options.interval);
    deadline = Date.now() + remaining;
    timer = setTimeout(() => {
      timer = undefined;
      remaining = options.interval;
      options.onAdvance();
    }, remaining);
  };

  element.addEventListener("focusin", stop, { signal: abort.signal });
  element.addEventListener(
    "keydown",
    () => {
      if (document.activeElement === element) {
        stop();
      }
    },
    { signal: abort.signal },
  );
  element.addEventListener(
    "focusout",
    () => {
      clearTimeout(focusTimer);
      focusTimer = setTimeout(schedule);
    },
    { signal: abort.signal },
  );
  document.addEventListener("visibilitychange", schedule, {
    signal: abort.signal,
  });
  options.motion?.addEventListener("change", schedule, {
    signal: abort.signal,
  });
  if (options.enabled && typeof IntersectionObserver === "function") {
    observer = new IntersectionObserver((entries) => {
      const entry = entries.find((candidate) => candidate.target === element);
      if (!entry) {
        return;
      }
      inViewport = entry.isIntersecting && entry.intersectionRatio > 0;
      schedule();
    });
    observer.observe(element);
  }

  return {
    stop,
    schedule,
    reset() {
      stop();
      remaining = options.interval;
    },
    setPaused(nextPaused: boolean) {
      paused = nextPaused;
      schedule();
    },
    destroy() {
      abort.abort();
      observer?.disconnect();
      clearTimeout(focusTimer);
      stop();
    },
  };
}
