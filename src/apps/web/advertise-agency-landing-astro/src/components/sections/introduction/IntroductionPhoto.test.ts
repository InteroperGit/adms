import { viewportQueries } from "@/styles/viewportBreakpoints.mjs";
// @vitest-environment node
import { expect, it } from "vitest";
import type { IntroductionPhoto as PhotoData } from "@/types/introduction";
import Component from "./IntroductionPhoto.astro";
import { render } from "../../../../tests/helpers/render";

const photoData: PhotoData = {
  src: "/images/introduction.webp",
  alt: "Storefront sign",
  width: 1200,
  height: 900,
  source: "Test source",
  projectContext: "Test context",
  publicationPermission: "Test permission",
  approved: true,
  desktopFocalPoint: { x: 45, y: 40 },
  mobileFocalPoint: { x: 62, y: 36 },
};

it("renders a public photo with its approved focal points", async () => {
  const body = await render(Component, {
    photo: photoData,
  });
  const frame = body.querySelector(".introduction-photo");
  const image = frame?.querySelector("img");

  expect(image).toHaveAttribute("src", photoData.src);
  expect(image).toHaveAttribute("alt", photoData.alt);
  expect(image).toHaveAttribute("width", String(photoData.width));
  expect(image).toHaveAttribute("height", String(photoData.height));
  expect(image).toHaveAttribute("loading", "eager");
  expect(image).toHaveAttribute("fetchpriority", "high");
  expect(frame?.querySelector(".responsive-image-frame")).toHaveStyle({
    "--media-position": "45% 40%",
    "--mobile-media-position": "62% 36%",
  });
});

it("renders bundled media through the responsive image pipeline", async () => {
  const bundledPhoto = {
    ...photoData,
    src: "/src/assets/offers/storefront.webp",
  };
  const body = await render(Component, {
    photo: bundledPhoto,
  });
  const image = body.querySelector(".introduction-photo img");

  expect(image).toHaveAttribute("alt", bundledPhoto.alt);
  expect(image).toHaveAttribute("srcset");
  expect(image).toHaveAttribute(
    "sizes",
    `${viewportQueries.desktop} 46vw, 100vw`,
  );
  expect(image).toHaveAttribute("loading", "eager");
  expect(image).toHaveAttribute("fetchpriority", "high");
});
