// @vitest-environment node
// Gallery links remain usable when the client enhancement is unavailable.
import { expect, it } from "vitest";
import ImageGallery from "@/components/ui/media/ImageGallery.astro";
import { render } from "@tests/helpers/render";

const carouselThreshold = 6;

it("renders every image as a native link in the tile gallery", async () => {
  const image = (src: string) => ({
    src,
    alt: "Gallery image",
    width: 800,
    height: 600,
  });
  const body = await render(ImageGallery, {
    images: [image("/one.webp"), image("/two.webp")],
    carouselThreshold,
  });
  expect(body.querySelector(".gallery-grid")).toBeInTheDocument();
  expect(
    body.querySelectorAll(".media-gallery-view-tiles .gallery-tile"),
  ).toHaveLength(2);
  expect(
    body.querySelector(".media-gallery-view-tiles .gallery-tile"),
  ).toHaveAttribute("aria-current", "true");
  expect(body.querySelector("[data-gallery-dialog]")).toBeInTheDocument();
});

it("selects the carousel by default above the configured threshold", async () => {
  const images = Array.from({ length: 7 }, (_, index) => ({
    src: `/image-${index}.webp`,
    alt: `Gallery image ${index}`,
    width: 800,
    height: 600,
  }));
  const body = await render(ImageGallery, { images, carouselThreshold });

  expect(body.querySelector(".media-gallery")).toHaveAttribute(
    "data-gallery-view",
    "carousel",
  );
  expect(body.querySelectorAll(".card-carousel .gallery-tile")).toHaveLength(7);
});

it("keeps up to three images in tiles without view controls", async () => {
  const images = Array.from({ length: 3 }, (_, index) => ({
    src: `/image-${index}.webp`,
    alt: `Gallery image ${index}`,
    width: 800,
    height: 600,
  }));
  const body = await render(ImageGallery, { images, carouselThreshold });

  expect(body.querySelector(".media-gallery")).toHaveAttribute(
    "data-gallery-view",
    "tiles",
  );
  expect(body.querySelector("[data-gallery-view-button]")).toBeNull();
  expect(body.querySelector(".media-gallery-view-carousel")).toBeNull();
});

it("shows view controls for four or more images", async () => {
  const images = Array.from({ length: 4 }, (_, index) => ({
    src: `/image-${index}.webp`,
    alt: `Gallery image ${index}`,
    width: 800,
    height: 600,
  }));
  const body = await render(ImageGallery, { images, carouselThreshold });

  expect(
    body.querySelector("[data-gallery-view-button=tiles]"),
  ).toBeInTheDocument();
  expect(
    body.querySelector("[data-gallery-view-button=carousel]"),
  ).toBeInTheDocument();
  expect(body.querySelector(".media-gallery")).toHaveAttribute(
    "data-gallery-view",
    "tiles",
  );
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
    carouselThreshold,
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
    carouselThreshold,
  });
  expect(body.querySelector(".media-gallery")).toBeNull();
  expect(body.querySelector("[data-gallery-dialog]")).toBeNull();
});
