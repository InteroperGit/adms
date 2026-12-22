// Resolve bundled media to emitted URLs without depending on content schemas.
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";
import { getImageFingerprint, withFingerprint } from "./imageFingerprint";
import { resolvePublicImageUrl } from "./resolvePublicImageUrl";
import type { MediaImage } from "./types";

const originals = import.meta.glob<ImageMetadata>(
  "/src/assets/**/*.{avif,jpeg,jpg,png,webp}",
  { eager: true, import: "default" },
);
const vectorSources = import.meta.glob<string>("/src/assets/**/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

const RESPONSIVE_WIDTHS = [320, 640, 960, 1280];
const MAX_RESPONSIVE_WIDTH = 1440;

/** Return responsive candidates that never exceed their source dimensions. */
export function getResponsiveWidths(sourceWidth: number) {
  return [
    ...new Set([
      ...RESPONSIVE_WIDTHS.filter((candidate) => candidate < sourceWidth),
      Math.min(sourceWidth, MAX_RESPONSIVE_WIDTH),
    ]),
  ].sort((left, right) => left - right);
}

/** Share asset lookup with responsive media and full-size gallery links. */
export function getImageMetadata(src: string) {
  const original = originals[resolveAssetPath(src)];
  if (isLocalAsset(src) && !original) {
    if (getPathname(src).endsWith(".svg")) {
      return undefined;
    }
    throw new Error(`Image asset not found: ${src}`);
  }
  if (!original || !import.meta.env.DEV) {
    return original;
  }
  const fingerprint = getImageFingerprint(resolveAssetPath(src));
  return {
    ...original,
    src: withFingerprint(original.src, fingerprint),
  };
}

export function resolveAssetPath(src: string) {
  if (!src.startsWith("/") || src.startsWith("//")) {
    return src;
  }
  const pathname = getPathname(src);
  if (isRuntimeMedia(pathname)) {
    return `/src/assets/generated${pathname}`;
  }
  return pathname;
}

function isLocalAsset(src: string) {
  if (!src.startsWith("/") || src.startsWith("//")) {
    return false;
  }
  const pathname = getPathname(src);
  return pathname.startsWith("/src/assets/") || isRuntimeMedia(pathname);
}

function isRuntimeMedia(src: string) {
  return src.startsWith("/media/site/") || src.startsWith("/media/articles/");
}

/** Resolve bundled SVGs as emitted URLs without sending them to Sharp. */
export function getVectorImageUrl(src: string) {
  const source = vectorSources[resolveAssetPath(src)];
  if (isLocalAsset(src) && getPathname(src).endsWith(".svg") && !source) {
    throw new Error(`Image asset not found: ${src}`);
  }
  if (!source || !import.meta.env.DEV) {
    return source;
  }
  // Vite may inline a small SVG; serve the prepared file directly in dev.
  return getDevVectorUrl(src, getImageFingerprint(resolveAssetPath(src)));
}

/** Map authored media paths to served files without losing URL metadata. */
export function getDevVectorUrl(src: string, fingerprint: string) {
  const url = new URL(src, "http://astro.local");
  url.pathname = resolveAssetPath(src);
  return withFingerprint(
    `${url.pathname}${url.search}${url.hash}`,
    fingerprint,
  );
}

function getPathname(src: string) {
  return new URL(src, "http://astro.local").pathname;
}

/** Resolve prepared public images; missing bundled media fails. */
export async function resolveImage(image: MediaImage) {
  if (!isLocalAsset(image.src)) {
    const src = resolvePublicImageUrl(image.src);
    return src === image.src ? image : { ...image, src };
  }
  const original = getImageMetadata(image.src);
  if (!original) {
    const source = getVectorImageUrl(image.src);
    if (source) {
      return { ...image, src: source };
    }
    throw new Error(`Image asset not found: ${image.src}`);
  }
  const optimized = await getImage({
    src: original,
    width: Math.min(original.width, image.width, 1440),
    format: "webp",
  });
  return { ...image, src: optimized.src };
}
