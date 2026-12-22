// @vitest-environment node
// Content media exposes intrinsic dimensions and authored focal points.
import { expect, it } from "vitest";
import ResponsiveImage from "@/components/ui/media/ResponsiveImage.astro";
import { getImageMetadata } from "@/components/ui/media/resolveImage";
import { render } from "@tests/helpers/render";

it("renders public media with reserved geometry and metadata", async () => {
  const body = await render(ResponsiveImage, {
    src: "/fixture.webp",
    alt: "Fixture",
    width: 800,
    height: 600,
    focalPoint: { x: 20, y: 30 },
    caption: "Caption",
    crop: "cover-3:2",
    priority: true,
  });
  const frame = body.querySelector(".responsive-image-frame");
  expect(frame).toHaveAttribute("data-image-state", "idle");
  expect(frame).toHaveAttribute("data-image-loading", "eager");
  expect(frame).toHaveStyle("--media-position: 20% 30%");
  expect(frame).toHaveClass("responsive-image-cover-3-2");
  expect(body.querySelector("[data-image-skeleton]")).toBeNull();
  expect(body.querySelector("img")).toHaveAttribute("alt", "Fixture");
  expect(body.querySelector("img")).toHaveAttribute("width", "800");
  expect(body.querySelector("img")).toHaveAttribute("height", "600");
  expect(body.querySelector("img")).toHaveAttribute("loading", "eager");
  expect(body.querySelector("img")).toHaveAttribute("fetchpriority", "high");
});

it("shows a readable error for missing media", async () => {
  const body = await render(ResponsiveImage, {
    src: "/missing.webp",
    alt: "<b>Missing</b>",
    width: 320,
    height: 180,
  });
  expect(body.querySelector(".responsive-image-frame")).toHaveAttribute(
    "data-image-loading",
    "lazy",
  );
  expect(body.querySelector("[data-image-skeleton]")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  expect(body.querySelector("img")).toHaveAttribute("src", "/missing.webp");
  expect(body.querySelector(".responsive-image-error")).toHaveAttribute(
    "role",
    "status",
  );
  expect(body.querySelector("b")).toBeNull();
});

it("renders optimized responsive candidates without upscaling", async () => {
  const src = "/src/assets/introduction/storefront-sign.webp";
  const metadata = getImageMetadata(src)!;
  const body = await render(ResponsiveImage, {
    src,
    alt: "Fixture",
    width: 800,
    height: 600,
    sizes: "(min-width: 48rem) 40rem, 94vw",
  });
  const image = body.querySelector("img")!;
  const srcset = image.getAttribute("srcset")!;
  const candidates = srcset
    .split(",")
    .map((candidate) =>
      Number(candidate.trim().split(/\s+/).at(-1)!.slice(0, -1)),
    );
  const urls = [
    image.getAttribute("src")!,
    ...srcset.split(",").map((candidate) => candidate.trim().split(/\s+/)[0]),
  ];
  const versions = urls.map((url) => {
    const request = new URL(url, "http://astro.local");
    const source = request.searchParams.get("href") ?? request.href;
    return new URL(source, "http://astro.local").searchParams.get("v");
  });

  expect(image).toHaveAttribute("sizes", "(min-width: 48rem) 40rem, 94vw");
  expect(candidates.length).toBeGreaterThan(1);
  expect(Math.max(...candidates)).toBeLessThanOrEqual(metadata.width);
  expect(versions[0]).toMatch(/^[a-f0-9]{16}$/);
  expect(new Set(versions)).toEqual(new Set([versions[0]]));
  expect(image).toHaveAttribute("loading", "lazy");
});

it("renders bundled SVG with a dev fingerprint and reserved dimensions", async () => {
  const body = await render(ResponsiveImage, {
    src: "/src/assets/services/vyveski-demo.svg",
    alt: "Vector fixture",
    width: 800,
    height: 600,
  });
  const image = body.querySelector("img")!;

  expect(image).toHaveAttribute("src");
  expect(image.getAttribute("src")).toMatch(
    /^\/src\/assets\/.*\.svg\?v=[a-f0-9]{16}$/,
  );
  expect(image).toHaveAttribute("width", "800");
  expect(image).toHaveAttribute("height", "600");
  expect(image).toHaveAttribute("loading", "lazy");
});

it("keeps SVG sources available to the client loading state", async () => {
  const body = await render(ResponsiveImage, {
    src: "/src/assets/services/vyveski-demo.svg",
    alt: "Vector fixture",
    width: 800,
    height: 600,
  });

  expect(body.querySelector(".responsive-image-frame")).toHaveAttribute(
    "data-image-state",
    "idle",
  );
  expect(body.querySelector(".responsive-image-error")).toHaveAttribute(
    "role",
    "status",
  );
});

it("omits sizes for plain public and SVG images", async () => {
  for (const src of [
    "/fixture.webp",
    "/src/assets/services/vyveski-demo.svg",
  ]) {
    const body = await render(ResponsiveImage, {
      src,
      alt: "Fixture",
      width: 800,
      height: 600,
    });
    expect(body.querySelector("img")).not.toHaveAttribute("sizes");
  }
});
