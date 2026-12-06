// @vitest-environment node
import { expect, it } from "vitest";
import Component from "@/components/ui/carousel/cylinder-carousel/CarouselControl.astro";
import { render } from "@tests/helpers/render";

it("renders a transparent-background cylinder arrow", async () => {
  const body = await render(Component, {
    direction: "next",
    label: "Next image",
    dataCylinder: "next",
  });
  const control = body.querySelector("button");

  expect(control).toHaveClass("carousel-control", "cylinder-arrow");
  expect(control).toHaveAttribute("type", "button");
  expect(control).toHaveAttribute("aria-label", "Next image");
  expect(control).toHaveAttribute("data-cylinder-next");
  expect(control).not.toHaveAttribute("data-cylinder-prev");
});

it("renders a supplied arrow icon instead of the fallback", async () => {
  const body = await render(
    Component,
    {
      direction: "next",
      label: "Next image",
    },
    {
      default: '<svg class="custom-arrow" aria-hidden="true"></svg>',
    },
  );

  expect(body.querySelector(".custom-arrow")).not.toBeNull();
  expect(body.querySelector("path")).toBeNull();
});
