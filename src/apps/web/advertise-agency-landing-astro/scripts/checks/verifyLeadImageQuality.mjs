import { JSDOM } from "jsdom";

// A switchable gallery has one lead image rendered in two exclusive views.
export function hasValidLeadImage(html) {
  const document = new JSDOM(html).window.document;
  const images = [...document.querySelectorAll('img[fetchpriority="high"]')];
  if (images.length === 0 && document.querySelector(".content-blocks")) {
    return !document.querySelector(
      '[data-block-type="image"], [data-block-type="image-gallery"]',
    );
  }
  if (!images.every((image) => image.getAttribute("loading") === "eager")) {
    return false;
  }
  if (images.length === 1) {
    return true;
  }
  if (images.length !== 2) {
    return false;
  }
  const [first, second] = images;
  const gallery = first.closest("[data-gallery]");
  return Boolean(
    gallery &&
    second.closest("[data-gallery]") === gallery &&
    first.getAttribute("src") &&
    first.getAttribute("src") === second.getAttribute("src") &&
    gallery.querySelector(".media-gallery-view-tiles")?.contains(first) &&
    gallery.querySelector(".media-gallery-view-carousel")?.contains(second),
  );
}
