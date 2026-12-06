// @vitest-environment jsdom
import { expect, it, vi } from "vitest";
import { bindGestures } from "@/components/ui/carousel/cylinder-carousel/cylinderCarouselGestures";

it("ignores interactive targets and removes listeners on abort", () => {
  const element = document.createElement("div");
  const button = document.createElement("button");
  element.append(button);
  const abort = new AbortController();
  const start = vi.fn();
  bindGestures(element, abort.signal, start, vi.fn(), vi.fn());
  const event = new MouseEvent("pointerdown", { bubbles: true, button: 0 });
  Object.defineProperty(event, "isPrimary", { value: true });
  button.dispatchEvent(event);
  expect(start).not.toHaveBeenCalled();
  abort.abort();
  element.dispatchEvent(event);
  expect(start).not.toHaveBeenCalled();
});
