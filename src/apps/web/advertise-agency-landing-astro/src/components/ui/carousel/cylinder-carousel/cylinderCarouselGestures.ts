const SWIPE_INTENT_PX = 8;
const SWIPE_COMMIT_PX = 30;

// Keep gesture state local while the carousel owns slide transitions.
export function bindGestures(
  element: HTMLElement,
  signal: AbortSignal,
  onStart: () => void,
  onDrag: (offset: number) => void,
  onFinish: (step: number) => void,
) {
  let pointer: { id: number; x: number; y: number } | undefined;
  element.addEventListener(
    "pointerdown",
    (event: PointerEvent) => {
      if (
        !event.isPrimary ||
        event.button !== 0 ||
        (event.target instanceof Element &&
          event.target.closest("a,button,input,textarea,select"))
      ) {
        return;
      }
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
      window.getSelection()?.removeAllRanges();
      try {
        element.setPointerCapture?.(event.pointerId);
      } catch {
        // Synthetic events do not have an active pointer to capture.
      }
      element.dataset.dragging = "true";
      onStart();
    },
    { signal: signal },
  );
  element.addEventListener(
    "pointermove",
    (event: PointerEvent) => {
      if (!pointer || pointer.id !== event.pointerId) {
        return;
      }
      const deltaX = event.clientX - pointer.x;
      const deltaY = event.clientY - pointer.y;
      if (
        Math.abs(deltaX) > Math.abs(deltaY) &&
        Math.abs(deltaX) > SWIPE_INTENT_PX
      ) {
        event.preventDefault();
        element.dataset.swiping = "true";
        window.getSelection()?.removeAllRanges();
        onDrag(deltaX);
      }
    },
    { signal: signal },
  );
  element.addEventListener(
    "pointerup",
    (event: PointerEvent) => {
      if (!pointer || pointer.id !== event.pointerId) {
        return;
      }
      const deltaX = event.clientX - pointer.x;
      const deltaY = event.clientY - pointer.y;
      pointer = undefined;
      delete element.dataset.dragging;
      delete element.dataset.swiping;
      if (
        Math.abs(deltaX) > SWIPE_COMMIT_PX &&
        Math.abs(deltaX) > Math.abs(deltaY)
      ) {
        onFinish(deltaX < 0 ? 1 : -1);
      } else {
        onFinish(0);
      }
    },
    { signal: signal },
  );
  element.addEventListener(
    "pointercancel",
    () => {
      if (!pointer) {
        return;
      }
      pointer = undefined;
      delete element.dataset.dragging;
      delete element.dataset.swiping;
      onFinish(0);
    },
    { signal: signal },
  );
}
