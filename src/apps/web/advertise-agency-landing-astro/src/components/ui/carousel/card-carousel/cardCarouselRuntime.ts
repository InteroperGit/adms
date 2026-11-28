// Support scrolling gestures and optional arrows for overflowing cards.
const SCROLL_TOLERANCE_PX = 1;
const MOUSE_DRAG_THRESHOLD_PX = 4;
const PREVIOUS_CARD_DIRECTION = -1;
const NEXT_CARD_DIRECTION = 1;
type CardDirection =
  typeof PREVIOUS_CARD_DIRECTION | typeof NEXT_CARD_DIRECTION;

function initializeCardCarousel(carousel: HTMLElement) {
  const viewport = carousel.querySelector<HTMLElement>(
    ".card-carousel-viewport",
  );
  const track = carousel.querySelector<HTMLElement>(".card-carousel-track");
  const controls = carousel.querySelector<HTMLElement>(
    ".card-carousel-controls",
  );
  const previous = controls?.querySelector<HTMLButtonElement>(
    '[data-direction="-1"]',
  );
  const next = controls?.querySelector<HTMLButtonElement>(
    '[data-direction="1"]',
  );

  if (!viewport || !track) {
    return;
  }

  const cards = [...track.children];
  if (cards.length < 2) {
    return;
  }

  const abort = new AbortController();
  const { signal } = abort;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  viewport.classList.add("is-enhanced");

  const scrollByCard = (direction: CardDirection) => {
    const firstCard = cards[0] as HTMLElement;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const distance = firstCard.getBoundingClientRect().width + gap;
    viewport.scrollBy({
      left: direction * distance,
      behavior: motion.matches ? "auto" : "smooth",
    });
  };

  const snapAfterDrag = (direction: CardDirection) => {
    const firstCard = cards[0] as HTMLElement;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const distance = firstCard.getBoundingClientRect().width + gap;
    const currentCard = Math.round(scrollStartLeft / distance);
    const maximumScroll = viewport.scrollWidth - viewport.clientWidth;
    const left = Math.max(
      0,
      Math.min(maximumScroll, (currentCard + direction) * distance),
    );

    viewport.scrollTo({
      left,
      behavior: motion.matches ? "auto" : "smooth",
    });
  };

  const scrollToEdge = (edge: "start" | "end") => {
    const left =
      edge === "start" ? 0 : viewport.scrollWidth - viewport.clientWidth;
    viewport.scrollTo({
      left,
      behavior: motion.matches ? "auto" : "smooth",
    });
  };

  const handleViewportKeydown = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      scrollByCard(
        event.key === "ArrowLeft"
          ? PREVIOUS_CARD_DIRECTION
          : NEXT_CARD_DIRECTION,
      );
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      scrollToEdge(event.key === "Home" ? "start" : "end");
    }
  };

  let activePointerId: number | null = null;
  let pointerStartY = 0;
  let pointerStartX = 0;
  let scrollStartLeft = 0;
  let didDrag = false;
  let isTouchDragging = false;
  let suppressNextClick = false;

  const startPointerDrag = (event: PointerEvent) => {
    if (
      (event.pointerType !== "mouse" && event.pointerType !== "touch") ||
      (event.pointerType === "mouse" && event.button !== 0)
    ) {
      return;
    }

    activePointerId = event.pointerId;
    pointerStartY = event.clientY;
    pointerStartX = event.clientX;
    scrollStartLeft = viewport.scrollLeft;
    didDrag = false;
    isTouchDragging = false;
    suppressNextClick = false;
    viewport.classList.add("is-dragging");
    if (event.pointerType === "mouse") {
      viewport.classList.add("is-mouse-pressed");
    }
  };

  const movePointerDrag = (event: PointerEvent) => {
    if (event.pointerId !== activePointerId) {
      return;
    }

    const distance = event.clientX - pointerStartX;
    const verticalDistance = event.clientY - pointerStartY;
    if (
      event.pointerType === "touch" &&
      !isTouchDragging &&
      (Math.abs(distance) < MOUSE_DRAG_THRESHOLD_PX ||
        Math.abs(distance) < Math.abs(verticalDistance))
    ) {
      return;
    }
    if (
      event.pointerType === "mouse" &&
      Math.abs(distance) < MOUSE_DRAG_THRESHOLD_PX
    ) {
      return;
    }

    isTouchDragging ||= event.pointerType === "touch";
    didDrag = Math.abs(distance) >= MOUSE_DRAG_THRESHOLD_PX;
    viewport.setPointerCapture?.(event.pointerId);
    viewport.scrollLeft = scrollStartLeft - distance;
    event.preventDefault();
  };

  const finishPointerDrag = (event: PointerEvent) => {
    if (event.pointerId !== activePointerId) {
      return;
    }

    if (didDrag) {
      snapAfterDrag(
        event.clientX < pointerStartX
          ? NEXT_CARD_DIRECTION
          : PREVIOUS_CARD_DIRECTION,
      );
    }
    activePointerId = null;
    isTouchDragging = false;
    viewport.classList.remove("is-dragging");
    viewport.classList.remove("is-mouse-pressed");
    suppressNextClick = didDrag;
    didDrag = false;
    if (viewport.hasPointerCapture?.(event.pointerId)) {
      viewport.releasePointerCapture?.(event.pointerId);
    }
  };

  const suppressDragClick = (event: MouseEvent) => {
    if (!suppressNextClick) {
      return;
    }

    suppressNextClick = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const preventImageDrag = (event: DragEvent) => {
    if (event.target instanceof HTMLImageElement) {
      event.preventDefault();
    }
  };

  viewport.addEventListener("dragstart", preventImageDrag, { signal });
  viewport.addEventListener("keydown", handleViewportKeydown, { signal });
  viewport.addEventListener("pointerdown", startPointerDrag, { signal });
  window.addEventListener("pointermove", movePointerDrag, { signal });
  window.addEventListener("pointerup", finishPointerDrag, { signal });
  window.addEventListener("pointercancel", finishPointerDrag, { signal });
  viewport.addEventListener("click", suppressDragClick, {
    capture: true,
    signal,
  });
  let resizeObserver: ResizeObserver | undefined;
  if (controls && previous && next) {
    const updateControls = () => {
      const maximumScroll = viewport.scrollWidth - viewport.clientWidth;
      const overflows = maximumScroll > SCROLL_TOLERANCE_PX;
      controls.hidden = !overflows;
      previous.disabled =
        !overflows || viewport.scrollLeft <= SCROLL_TOLERANCE_PX;
      next.disabled =
        !overflows ||
        viewport.scrollLeft >= maximumScroll - SCROLL_TOLERANCE_PX;
    };

    // Repeated arrow clicks must not start selecting neighboring cards.
    controls.addEventListener(
      "mousedown",
      (event) => {
        if (event.detail > 1) {
          event.preventDefault();
        }
      },
      { signal },
    );
    previous.addEventListener(
      "click",
      () => scrollByCard(PREVIOUS_CARD_DIRECTION),
      { signal },
    );
    next.addEventListener("click", () => scrollByCard(NEXT_CARD_DIRECTION), {
      signal,
    });
    viewport.addEventListener("scroll", updateControls, { signal });
    window.addEventListener("resize", updateControls, { signal });
    motion.addEventListener("change", updateControls, { signal });
    if (typeof ResizeObserver === "function") {
      resizeObserver = new ResizeObserver(updateControls);
      resizeObserver.observe(viewport);
      resizeObserver.observe(track);
    }
    updateControls();
  }

  window.addEventListener(
    "pagehide",
    () => {
      abort.abort();
      resizeObserver?.disconnect();
      viewport.classList.remove("is-enhanced");
    },
    { once: true },
  );
}

export function initializeCardCarousels() {
  document
    .querySelectorAll<HTMLElement>(".card-carousel")
    .forEach(initializeCardCarousel);
}

export { initializeCardCarousel };
