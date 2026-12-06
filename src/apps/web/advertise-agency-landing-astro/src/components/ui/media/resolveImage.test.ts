// @vitest-environment node
// Astro performs encoding; this boundary owns lookup, limits and metadata.
import { beforeEach, expect, it, vi } from "vitest";
import { getImage } from "astro:assets";
import {
  getImageMetadata,
  getResponsiveWidths,
  resolveAssetPath,
  getVectorImageUrl,
  resolveImage,
} from "@/components/ui/media/resolveImage";

vi.mock("astro:assets", () => ({
  getImage: vi.fn().mockResolvedValue({ src: "/optimized.webp" }),
}));

// Supply one large asset to test the cap independently of editorial sizes.
vi.mock("/src/assets/services/vyveski-demo.png", () => ({
  default: {
    src: "/fixture-large.png",
    width: 2400,
    height: 1600,
    format: "png",
  },
}));

beforeEach(() => {
  vi.mocked(getImage)
    .mockReset()
    .mockResolvedValue({
      src: "/optimized.webp",
      options: { src: "/fixture.webp" },
      attributes: {},
      rawOptions: { src: "/fixture.webp" },
      srcSet: { values: [], attribute: "" },
    });
});

it(
  "preserves public and remote media a" + "nd rejects missing bundled assets",
  async () => {
    for (const src of [
      "/image.png",
      "https://images.unsplash.com/photo-example",
      "https://example.test/a.png",
    ]) {
      const image = { src, alt: "Fixture", width: 100, height: 50 };
      expect(await resolveImage(image)).toBe(image);
      expect(getImageMetadata(src)).toBeUndefined();
    }
    expect(getImage).not.toHaveBeenCalled();
    expect(() => getImageMetadata("/media/site/missing.jpg")).toThrow(
      "Image asset not found",
    );
    expect(getImageMetadata("/media/fixture.jpg")).toBeUndefined();
    expect(() => getImageMetadata("/src/assets/missing.png")).toThrow(
      "Image asset not found",
    );
    await expect(
      resolveImage({
        src: "/src/assets/missing.png",
        alt: "Missing",
        width: 1,
        height: 1,
      }),
    ).rejects.toThrow("not found");
    expect(getImage).not.toHaveBeenCalled();
  },
);

it.each([
  [319, [319]],
  [320, [320]],
  [639, [320, 639]],
  [1300, [320, 640, 960, 1280, 1300]],
  [1440, [320, 640, 960, 1280, 1440]],
  [1600, [320, 640, 960, 1280, 1440]],
])(
  "keeps the responsive width ladder bounded at %dpx",
  (sourceWidth, expected) => {
    expect(getResponsiveWidths(sourceWidth)).toEqual(expected);
  },
);

it("maps runtime media URLs to their generated Astro asset paths", () => {
  expect(resolveAssetPath("/media/site/carousel/neon-demo.png")).toBe(
    "/src/assets/generated/media/site/carousel/neon-demo.png",
  );
  expect(resolveAssetPath("/media/articles/projects/gallery.webp")).toBe(
    "/src/assets/generated/media/articles/projects/gallery.webp",
  );
});

it("resolves bundled SVG URLs without raster optimization", async () => {
  const src = "/src/assets/services/vyveski-demo.svg";
  const image = { src, alt: "Fixture", width: 640, height: 480 };
  const vectorUrl = getVectorImageUrl(src);

  expect(
    vectorUrl.startsWith("data:image/svg+xml") || vectorUrl.endsWith(".svg"),
  ).toBe(true);
  expect(getImageMetadata(src)).toBeUndefined();
  expect(await resolveImage(image)).toEqual({ ...image, src: vectorUrl });
  expect(getImage).not.toHaveBeenCalled();
  expect(() => getVectorImageUrl("/src/assets/missing.svg")).toThrow(
    "Image asset not found",
  );
});

it("caps width and preserves editorial image metadata", async () => {
  const src = "/src/assets/introduction/storefront-sign.webp";
  const original = getImageMetadata(src)!;
  expect(original.width).toBeGreaterThan(0);
  for (const width of [50, 5000]) {
    const image = {
      src,
      alt: "Fixture",
      width,
      height: 100,
      caption: "Caption",
      kind: "demo" as const,
      cropGuidance: "Keep the sign visible",
      focalPoint: { x: 25, y: 40 },
      mobileFocalPoint: { x: 60, y: 50 },
    };
    const before = structuredClone(image);
    expect(await resolveImage(image)).toEqual({
      ...image,
      src: "/optimized.webp",
    });
    expect(getImage).toHaveBeenLastCalledWith({
      src: original,
      width: Math.min(original.width, width, 1440),
      format: "webp",
    });
    expect(image).toEqual(before);
  }
});

it("returns stable bundled metadata from the Astro asset pipeline", () => {
  const src = "/src/assets/introduction/storefront-sign.webp";
  const metadata = getImageMetadata(src)!;
  expect(metadata).toMatchObject({
    width: 1200,
    height: 900,
    format: "webp",
  });
  expect(metadata.src).toEqual(expect.any(String));
  expect(getImageMetadata(src)).toBe(metadata);
  expect(getImage).not.toHaveBeenCalled();
});

it("caps a large bundled image at 1440px", async () => {
  const src = "/src/assets/services/vyveski-demo.png";
  const original = getImageMetadata(src)!;
  expect(original.width).toBeGreaterThan(1440);
  const image = { src, alt: "Fixture", width: 5000, height: 3000 };
  expect(await resolveImage(image)).toEqual({
    ...image,
    src: "/optimized.webp",
  });
  expect(getImage).toHaveBeenCalledWith({
    src: original,
    width: 1440,
    format: "webp",
  });
});

it("preserves image optimization failures for the build caller", async () => {
  const failure = new Error("Fixture encoding failure");
  vi.mocked(getImage).mockRejectedValueOnce(failure);
  await expect(
    resolveImage({
      src: "/src/assets/introduction/storefront-sign.webp",
      alt: "Fixture",
      width: 600,
      height: 450,
    }),
  ).rejects.toBe(failure);
});
