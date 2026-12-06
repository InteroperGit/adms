// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/ui/carousel/common/indicators/carousel-status/CarouselPlayback.astro";
import { render } from "@tests/helpers/render";

it("renders the playback action and decorative progress ring", async () => {
  const body = await render(Component, {});
  expect(body.querySelector("button")).toHaveAttribute(
    "aria-label",
    "Приостановить автопрокрутку",
  );
  expect(body.querySelector(".carousel-progress-ring")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  expect(body.querySelector("[data-play-icon]")).toHaveAttribute("hidden");
});
