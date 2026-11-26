// @vitest-environment node
// Gallery links remain usable when the client enhancement is unavailable.
import { expect, it } from "vitest";
import ImageGallery from "./ImageGallery.astro";
import { render } from "../../../../tests/helpers/render";

it("renders every image as a native link in the tile gallery", async () => {
  const image = (src: string) => ({
    src,
    alt: "Gallery image",
    width: 800,
    height: 600,
  });
  const body = await render(ImageGallery, {
    images: [image("/one.webp"), image("/two.webp")],
  });
  expect(body.querySelector(".gallery-grid")).toBeInTheDocument();
  expect(body.querySelectorAll(".gallery-tile")).toHaveLength(2);
  expect(body.querySelector(".gallery-tile")).toHaveAttribute(
    "aria-current",
    "true",
  );
  expect(body.querySelector("[data-gallery-dialog]")).toBeInTheDocument();
});

it("sizes a standalone detail image to its reading column", async () => {
  const body = await render(ImageGallery, {
    images: [
      {
        src: "/detail.webp",
        alt: "Detail image",
        width: 1200,
        height: 900,
      },
    ],
    layout: "single",
  });
  const gallery = body.querySelector(".media-gallery");
  const image = body.querySelector(".gallery-tile img");

  expect(gallery).toHaveAttribute("data-gallery-layout", "single");
  expect(body.querySelectorAll(".gallery-tile")).toHaveLength(1);
  expect(image).toHaveAttribute("alt", "Detail image");
  expect(image).toHaveAttribute("width", "1200");
  expect(image).toHaveAttribute("height", "900");
  expect(image).toHaveAttribute("loading", "lazy");
  expect(image).toHaveAttribute("decoding", "async");
  expect(body.querySelector("[data-gallery-dialog]")).toBeInTheDocument();
});

it("renders no interactive surface for an empty gallery", async () => {
  const body = await render(ImageGallery, {
    images: [],
    caption: "Empty gallery",
  });
  expect(body.querySelector(".media-gallery")).toBeNull();
  expect(body.querySelector("[data-gallery-dialog]")).toBeNull();
});

