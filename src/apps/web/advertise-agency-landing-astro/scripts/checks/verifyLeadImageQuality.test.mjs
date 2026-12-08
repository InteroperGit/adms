import { test } from "node:test";
import assert from "node:assert/strict";
import { hasValidLeadImage } from "./verifyLeadImageQuality.mjs";

const image = (src, priority = "high") =>
  `<img src="${src}" loading="eager" fetchpriority="${priority}">`;
const gallery = (first, second) => `<figure data-gallery>
  <div class="media-gallery-view-tiles">${first}</div>
  <div class="media-gallery-view-carousel">${second}</div>
</figure>`;

test("accepts one lead or matching views of the same gallery image", () => {
  assert.equal(hasValidLeadImage(image("/one")), true);
  assert.equal(hasValidLeadImage(image("/one") + image("/icon", "auto")), true);
  assert.equal(hasValidLeadImage(gallery(image("/one"), image("/one"))), true);
});

test("accepts text-only articles but requires priority for article media", () => {
  assert.equal(hasValidLeadImage('<div class="content-blocks"></div>'), true);
  for (const type of ["image", "image-gallery"]) {
    const article = `<div class="content-blocks">
      <div data-block-type="${type}">${image("/one", "auto")}</div>
    </div>`;
    assert.equal(hasValidLeadImage(article), false);
  }
});

test("rejects missing, unrelated or low-priority lead images", () => {
  assert.equal(hasValidLeadImage(""), false);
  assert.equal(hasValidLeadImage(image("/one", "auto")), false);
  assert.equal(
    hasValidLeadImage('<img loading="lazy" fetchpriority="high">'),
    false,
  );
  assert.equal(hasValidLeadImage(gallery(image("/one"), image("/two"))), false);
  assert.equal(hasValidLeadImage(image("/one") + image("/one")), false);
});
