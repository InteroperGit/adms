// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/ui/carousel/common/indicators/carousel-status/CarouselStatus.astro";
import { render } from "@tests/helpers/render";

it("renders accessible position controls and autoplay toggle", async () => {
  const body = await render(Component, {
    count: 3,
    slideLabel: "Slide",
    groupLabel: "Slides",
    manualNavigation: true,
    autoplay: true,
  });
  expect(body.querySelectorAll("button[data-index]")).toHaveLength(3);
  expect(body.querySelector("[data-autoplay-toggle]")).toHaveAttribute(
    "aria-label",
    "Приостановить автопрокрутку",
  );
  expect(body.querySelector("[data-status-current]")).toHaveTextContent("1");
});

it("renders passive positions without an autoplay toggle", async () => {
  const body = await render(Component, {
    count: 2,
    slideLabel: "Slide",
    groupLabel: "Slides",
    manualNavigation: false,
    autoplay: false,
  });
  expect(body.querySelectorAll("[data-index]")).toHaveLength(2);
  expect(body.querySelector("button")).toBeNull();
});
