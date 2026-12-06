// @vitest-environment node
// Decorative image placeholders stay out of accessible output.
import { expect, it } from "vitest";
import ResponsiveImage from "@/components/ui/media/ResponsiveImage.astro";
import { render } from "@tests/helpers/render";

it("renders a decorative placeholder for lazy images", async () => {
  const body = await render(ResponsiveImage, {
    src: "/fixture.webp",
    alt: "Fixture",
    width: 320,
    height: 180,
  });
  const skeleton = body.querySelector("[data-image-skeleton]");

  expect(skeleton).toHaveAttribute("aria-hidden", "true");
  expect(skeleton).toHaveClass("image-skeleton");
  expect(skeleton).toBeEmptyDOMElement();
});
