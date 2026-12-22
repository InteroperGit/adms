import { JSDOM } from "jsdom";

// A switchable gallery has one lead image rendered in two exclusive views.
export function hasValidLeadImage(html) {
  const document = new JSDOM(html).window.document;
  const article = document.querySelector(".content-blocks");
  if (article) {
    const media = article.querySelectorAll(
      '[data-block-type="image"] img, [data-block-type="image-gallery"] img',
    );
    return [...media].every(
      (image) =>
        image.getAttribute("loading") === "lazy" &&
        image.getAttribute("fetchpriority") !== "high",
    );
  }
  const images = [...document.querySelectorAll('img[fetchpriority="high"]')];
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
