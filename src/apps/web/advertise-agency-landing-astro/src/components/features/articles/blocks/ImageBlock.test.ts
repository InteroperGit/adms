// @vitest-environment node
// Image blocks keep captions adjacent to their responsive media.
import { expect, it } from "vitest";
import ImageBlock from "@/components/features/articles/blocks/ImageBlock.astro";
import { render } from "@tests/helpers/render";

it("renders image alt text, caption and intrinsic frame", async () => {
  const body = await render(ImageBlock, {
    block: {
      type: "image",
      status: "published" as const,
      id: "fixture-image",
      src: "/fixture.webp",
      alt: "Fixture",
      width: 800,
      height: 600,
      caption: "Fixture caption",
      focalPoint: { x: 25, y: 30 },
      mobileFocalPoint: { x: 40, y: 50 },
    },
  });
  expect(body.querySelector("img")).toHaveAttribute("alt", "Fixture");
  expect(body.querySelector("figure")).toHaveAttribute("id", "fixture-image");
  expect(body.querySelector("figcaption")).toHaveTextContent("Fixture caption");
  const frame = body.querySelector(".responsive-image-frame");
  expect(frame).not.toHaveClass("responsive-image-cover-4-3");
  expect(frame).toHaveStyle("--media-position: 25% 30%");
  expect(frame).toHaveStyle("--mobile-media-position: 40% 50%");
  expect(body.querySelector("img")).toHaveAttribute("loading", "lazy");
  expect(body.querySelector("a, dialog, [data-gallery]")).toBeNull();
});

it("omits an absent caption while preserving lazy media defaults", async () => {
  const body = await render(ImageBlock, {
    block: {
      type: "image",
      status: "published" as const,
      src: "/fixture.webp",
      alt: "Fixture",
      width: 640,
      height: 480,
    },
  });
  expect(body.querySelector("figcaption")).toBeNull();
  expect(body.querySelector("img")).toHaveAttribute("loading", "lazy");
});

it("sizes optimized images for the article container", async () => {
  const body = await render(ImageBlock, {
    block: {
      type: "image",
      status: "published" as const,
      src: "/src/assets/introduction/storefront-sign.webp",
      alt: "Fixture",
      width: 1200,
      height: 900,
    },
  });

  expect(body.querySelector("img")).toHaveAttribute(
    "sizes",
    "(width >= 1024px) min(100vw, calc(70vh * 1.3333333333333333)), 100vw",
  );
  expect(body.querySelector("img")).toHaveAttribute("srcset");
});

it("uses the portrait ratio to limit the frame width", async () => {
  const body = await render(ImageBlock, {
    block: {
      type: "image",
      status: "published" as const,
      src: "/fixture.webp",
      alt: "Portrait",
      width: 400,
      height: 800,
    },
  });

  expect(body.querySelector("figure")).toHaveStyle(
    "--content-image-width-limit: calc(70vh * 0.5)",
  );
});
