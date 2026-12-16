// @vitest-environment node
// Image blocks keep captions adjacent to their responsive media.
import { expect, it } from "vitest";
import ImageBlock from "@/components/features/articles/blocks/ImageBlock.astro";
import { render } from "@tests/helpers/render";

it("renders image alt text, caption and service crop state", async () => {
  const body = await render(ImageBlock, {
    block: {
      type: "image",
      id: "fixture-image",
      src: "/fixture.webp",
      alt: "Fixture",
      width: 800,
      height: 600,
      caption: "Fixture caption",
      focalPoint: { x: 25, y: 30 },
      mobileFocalPoint: { x: 40, y: 50 },
    },
    crop: "cover-4:3",
    priority: true,
  });
  expect(body.querySelector("img")).toHaveAttribute("alt", "Fixture");
  expect(body.querySelector("figure")).toHaveAttribute("id", "fixture-image");
  expect(body.querySelector("figcaption")).toHaveTextContent("Fixture caption");
  const frame = body.querySelector(".responsive-image-cover-4-3");
  expect(frame).toHaveStyle("--media-position: 25% 30%");
  expect(frame).toHaveStyle("--mobile-media-position: 40% 50%");
  expect(body.querySelector("img")).toHaveAttribute("loading", "eager");
  expect(body.querySelector("a, dialog, [data-gallery]")).toBeNull();
});

it("omits an absent caption while preserving lazy media defaults", async () => {
  const body = await render(ImageBlock, {
    block: {
      type: "image",
      src: "/fixture.webp",
      alt: "Fixture",
      width: 640,
      height: 480,
    },
  });
  expect(body.querySelector("figcaption")).toBeNull();
  expect(body.querySelector("img")).toHaveAttribute("loading", "lazy");
});
