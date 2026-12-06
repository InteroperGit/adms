// @vitest-environment node
import { expect, it } from "vitest";
import ImageGalleryThumbnail from "@/components/ui/media/ImageGalleryThumbnail.astro";
import { render } from "@tests/helpers/render";

it("renders an accessible selectable image", async () => {
  const body = await render(ImageGalleryThumbnail, {
    image: { src: "/image.webp", alt: "Image", width: 800, height: 600 },
    src: "/image.webp",
    index: 0,
  });
  expect(body.querySelector("button")).toHaveAttribute("aria-current", "true");
  expect(body.querySelector("img")).toHaveAttribute("alt", "");
});
