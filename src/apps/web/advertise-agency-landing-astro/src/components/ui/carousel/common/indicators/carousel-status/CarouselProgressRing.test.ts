// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/ui/carousel/common/indicators/carousel-status/CarouselProgressRing.astro";
import { render } from "@tests/helpers/render";

it("renders a decorative normalized circle for timer progress", async () => {
  const body = await render(Component, {});
  expect(body.querySelector(".carousel-progress-ring")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  expect(body.querySelector(".carousel-progress-ring circle")).toHaveAttribute(
    "pathLength",
    "1",
  );
});
