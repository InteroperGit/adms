import { viewportWidths, viewportHeights } from "@tests/e2e/viewportSizes";
// Browser contracts for the project gallery dialog and focus return.
import { expect, test } from "@tests/e2e/fixtures";

test.describe("touch gallery", () => {
  test.use({
    hasTouch: true,
    viewport: { width: viewportWidths.mobile, height: viewportHeights.phone },
  });

  test("image taps do not open the lightbox or navigate", async ({ page }) => {
    await page.goto("/projects/synthetic-project-1/");
    const originalUrl = page.url();
    const gallery = page.locator('[data-gallery-layout="tiles"]').first();
    const tile = gallery.locator(".gallery-tile").first();
    await expect(tile).toHaveAttribute("aria-disabled", "true");
    await expect(tile).toHaveAttribute("tabindex", "-1");
    await tile.scrollIntoViewIfNeeded();
    const box = await tile.boundingBox();
    expect(box).not.toBeNull();
    await page.touchscreen.tap(
      box!.x + box!.width / 2,
      box!.y + box!.height / 2,
    );
    await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await expect(gallery.locator("[data-gallery-dialog]")).toBeHidden();
    await expect(page).toHaveURL(originalUrl);
    const singleImage = page.locator("#single-image img");
    await singleImage.tap();
    await expect(page).toHaveURL(originalUrl);
    await expect(page.locator("#single-image dialog")).toHaveCount(0);
  });
});

test("large gallery shows only tiles on mobile", async ({ page }) => {
  await page.setViewportSize({
    width: viewportWidths.mobileMax,
    height: viewportHeights.standard,
  });
  await page.goto("/projects/synthetic-project-2/");
  const gallery = page.locator('[data-gallery-layout="tiles"]').first();
  const tiles = gallery.locator(".media-gallery-view-tiles");
  const carousel = gallery.locator(".media-gallery-view-carousel");
  const switcher = gallery.locator(".media-gallery-view-switcher");

  await expect(gallery).toHaveAttribute("data-gallery-view", "carousel");
  await expect(tiles.locator(".gallery-tile")).toHaveCount(9);
  await expect(tiles).toBeVisible();
  await expect(carousel).toBeHidden();
  await expect(switcher).toBeHidden();

  await page.setViewportSize({
    width: viewportWidths.tablet,
    height: viewportHeights.standard,
  });
  await expect(tiles).toBeHidden();
  await expect(carousel).toBeVisible();
  await expect(switcher).toBeVisible();
});

test("closes the lightbox when the viewport becomes mobile", async ({
  page,
}) => {
  await page.setViewportSize({
    width: viewportWidths.tablet,
    height: viewportHeights.standard,
  });
  await page.goto("/projects/synthetic-project-1/");
  const gallery = page.locator('[data-gallery-layout="tiles"]');
  await gallery.locator(".gallery-tile").first().click();
  const dialog = gallery.locator("[data-gallery-dialog]");
  await expect(dialog).toBeVisible();
  await page.setViewportSize({
    width: viewportWidths.mobileMax,
    height: viewportHeights.standard,
  });
  await expect(dialog).toBeHidden();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
});

test("gallery navigation wraps and returns focus to the first tile", async ({
  page,
}) => {
  await page.goto("/projects/synthetic-project-1/");
  const gallery = page.locator('[data-gallery-layout="tiles"]');
  const dialog = gallery.locator("[data-gallery-dialog]");
  const image = gallery.locator("[data-gallery-image]");

  await gallery.locator(".gallery-tile").first().click();
  await expect(dialog).toBeVisible();
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await gallery.locator("[data-gallery-next]").click();
  await expect(image).toHaveAttribute("alt", "Two");
  await gallery.locator("[data-gallery-previous]").click();
  await expect(image).toHaveAttribute("alt", "One");
  await gallery.locator("[data-gallery-previous]").click();
  await expect(image).toHaveAttribute("alt", "Two");
  await expect(
    dialog.locator('[data-gallery-lightbox-thumb="1"]'),
  ).toHaveAttribute("aria-current", "true");

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  await expect(gallery.locator(".gallery-tile").first()).toBeFocused();
});

test("thumbnail panel fits its contents up to the maximum width", async ({
  page,
}) => {
  await page.setViewportSize({
    width: viewportWidths.desktopSample,
    height: viewportHeights.standard,
  });
  await page.goto("/projects/synthetic-project-1/");
  const gallery = page.locator('[data-gallery-layout="tiles"]');
  await gallery.locator(".gallery-tile").first().click();
  const panel = gallery.locator("[data-gallery-dialog] .card-carousel");
  const thumbs = panel.locator("[data-gallery-lightbox-thumb]");
  const panelBox = await panel.boundingBox();
  const firstBox = await thumbs.first().boundingBox();
  const lastBox = await thumbs.last().boundingBox();
  expect(panelBox).not.toBeNull();
  expect(firstBox).not.toBeNull();
  expect(lastBox).not.toBeNull();
  expect(
    panelBox!.width - (lastBox!.x + lastBox!.width - firstBox!.x),
  ).toBeLessThan(50);
  expect(panelBox!.width).toBeLessThan(42 * 16);
});

test("double-clicking image navigation does not select the image", async ({
  page,
}) => {
  await page.goto("/projects/synthetic-project-1/");
  const gallery = page.locator('[data-gallery-layout="tiles"]');
  await gallery.locator(".gallery-tile").first().click();
  const dialog = gallery.locator("[data-gallery-dialog]");

  for (const direction of ["next", "previous"]) {
    await dialog.locator(`[data-gallery-${direction}]`).dblclick();
    expect(await page.evaluate(() => window.getSelection()?.isCollapsed)).toBe(
      true,
    );
  }
  await expect(dialog.locator("[data-gallery-image]")).toHaveAttribute(
    "alt",
    "One",
  );
});

test("rounds the visible image after resizing and navigation", async ({
  page,
}) => {
  await page.setViewportSize({
    width: viewportWidths.desktopSample,
    height: viewportHeights.standard,
  });
  await page.goto("/projects/synthetic-project-1/");
  const gallery = page.locator('[data-gallery-layout="tiles"]');
  await gallery.locator(".gallery-tile").first().click();
  const dialog = gallery.locator("[data-gallery-dialog]");
  const image = dialog.locator("[data-gallery-image]");

  const clipMatchesImage = () =>
    image.evaluate((node: HTMLImageElement) => {
      const { clientWidth, clientHeight, naturalWidth, naturalHeight } = node;
      if (!clientWidth || !clientHeight || !naturalWidth || !naturalHeight) {
        return false;
      }
      const scale = Math.min(
        clientWidth / naturalWidth,
        clientHeight / naturalHeight,
      );
      const expected = (clientWidth - naturalWidth * scale) / 2;
      const match = node.style.clipPath.match(/inset\(([^)]+) round/);
      const offsets = match?.[1].split(" ").map(parseFloat);
      const horizontal = offsets?.[1] ?? offsets?.[0];
      return horizontal !== undefined && Math.abs(horizontal - expected) < 1;
    });

  await expect.poll(clipMatchesImage).toBe(true);
  await dialog.locator("[data-gallery-next]").click();
  await expect(image).toHaveAttribute("alt", "Two");
  await expect.poll(clipMatchesImage).toBe(true);
  await page.setViewportSize({
    width: viewportWidths.tablet,
    height: viewportHeights.phone,
  });
  await expect.poll(clipMatchesImage).toBe(true);
});

test("second gallery tile opens and restores its focus", async ({ page }) => {
  await page.goto("/projects/synthetic-project-1/");
  const gallery = page.locator('[data-gallery-layout="tiles"]');
  const tile = gallery.locator('[data-gallery-open="1"]');
  const dialog = gallery.locator("[data-gallery-dialog]");

  await tile.click();
  await expect(dialog).toBeVisible();
  await expect(gallery.locator("[data-gallery-image]")).toHaveAttribute(
    "alt",
    "Two",
  );
  await dialog.locator("[data-gallery-close]").click();
  await expect(dialog).toBeHidden();
  await expect(tile).toBeFocused();
});

test("single article image does not zoom or open on interaction", async ({
  page,
}) => {
  await page.goto("/projects/synthetic-project-1/");
  const originalUrl = page.url();
  const figure = page.locator("#single-image");
  const image = figure.locator("img");

  await expect(image).toHaveAttribute("alt", "Single image");
  await image.hover();
  await expect(image).toHaveCSS("transform", "none");
  await image.click();
  await expect(page).toHaveURL(originalUrl);
  await expect(figure.locator("a, dialog, [data-gallery]")).toHaveCount(0);
});

test("nine-image article gallery opens every tile in the lightbox", async ({
  page,
}) => {
  await page.goto("/projects/synthetic-project-2/");
  const gallery = page.locator('[data-gallery-layout="tiles"]').first();
  const switcher = gallery.locator('[data-gallery-view-button="tiles"]');
  if (await switcher.isVisible()) {
    await switcher.click();
  }
  const tiles = gallery.locator(".media-gallery-view-tiles .gallery-tile");
  const dialog = gallery.locator("[data-gallery-dialog]");

  await expect(tiles).toHaveCount(9);
  await tiles.nth(8).click();
  await expect(dialog).toBeVisible();
  await expect(gallery.locator("[data-gallery-image]")).toHaveAttribute(
    "alt",
    "Gallery image nine",
  );
  const selected = dialog.locator('[data-gallery-lightbox-thumb="8"]');
  await expect(selected).toHaveAttribute("aria-current", "true");
  await expect
    .poll(async () => {
      const card = await selected.boundingBox();
      const viewport = await dialog
        .locator(".card-carousel-viewport")
        .boundingBox();
      return (
        card &&
        viewport &&
        card.x >= viewport.x &&
        card.x + card.width <= viewport.x + viewport.width
      );
    })
    .toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(tiles.nth(8)).toBeFocused();
});

test("gallery tiles highlight when hovered by a mouse", async ({ page }) => {
  await page.goto("/projects/synthetic-project-2/");
  const gallery = page.locator('[data-gallery-layout="tiles"]').first();
  await gallery.locator('[data-gallery-view-button="tiles"]').click();
  const tile = gallery
    .locator(".media-gallery-view-tiles .gallery-tile")
    .first();
  const image = tile.locator(".responsive-image");

  await tile.hover();

  await expect(image).not.toHaveCSS("transform", "none");
});

for (const scenario of [
  { name: "three columns", width: viewportWidths.desktopSample, columns: 3 },
  { name: "two columns", width: viewportWidths.galleryTwoColumns, columns: 2 },
  { name: "one column", width: viewportWidths.mobileWide, columns: 1 },
]) {
  test(`article tile gallery uses ${scenario.name}`, async ({ page }) => {
    await page.setViewportSize({
      width: scenario.width,
      height: viewportHeights.desktop,
    });
    await page.goto("/projects/synthetic-project-2/");
    const gallery = page.locator('[data-gallery-layout="tiles"]').first();
    const switcher = gallery.locator('[data-gallery-view-button="tiles"]');
    if (await switcher.isVisible()) {
      await switcher.click();
    }
    const grid = gallery.locator(".gallery-grid");
    const columns = await grid.evaluate(
      (element) => getComputedStyle(element).columnCount,
    );

    expect(columns).toBe(String(scenario.columns));
    await page.screenshot({
      path:
        `output/playwright/task-141/article-2-${scenario.columns}` +
        "-columns.png",
      fullPage: true,
    });
  });
}

test("gallery keyboard controls keep focus inside the native dialog", async ({
  page,
}) => {
  await page.goto("/projects/synthetic-project-1/");
  const gallery = page.locator('[data-gallery-layout="tiles"]');
  const dialog = gallery.locator("[data-gallery-dialog]");
  const image = gallery.locator("[data-gallery-image]");
  const lightboxThumbs = dialog.locator("[data-gallery-lightbox-thumb]");

  await gallery.locator(".gallery-tile").first().click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(image).toHaveAttribute("alt", "Two");
  await page.keyboard.press("ArrowLeft");
  await expect(image).toHaveAttribute("alt", "One");
  await lightboxThumbs.nth(1).click();
  await expect(lightboxThumbs.nth(1)).toHaveAttribute("aria-current", "true");
  await expect(lightboxThumbs.nth(0)).not.toHaveAttribute(
    "aria-current",
    "true",
  );

  await dialog.locator("[data-gallery-close]").focus();
  await page.keyboard.press("Shift+Tab");
  await expect(
    dialog.locator('[data-gallery-lightbox-thumb="1"]'),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.locator("[data-gallery-close]")).toBeFocused();

  await page.mouse.click(1, 1);
  await expect(dialog).toBeHidden();
  await expect(gallery.locator(".gallery-tile").first()).toBeFocused();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
});

for (const scenario of [
  {
    name: "desktop",
    viewport: {
      width: viewportWidths.desktopSample,
      height: viewportHeights.standard,
    },
  },
  {
    name: "tablet reduced motion",
    viewport: {
      width: viewportWidths.tablet,
      height: viewportHeights.standard,
    },
  },
]) {
  test(`first gallery tile works at ${scenario.name}`, async ({ page }) => {
    await page.setViewportSize(scenario.viewport);
    if (scenario.name === "tablet reduced motion") {
      await page.emulateMedia({ reducedMotion: "reduce" });
    }
    await page.goto("/projects/synthetic-project-1/");
    const gallery = page.locator('[data-gallery-layout="tiles"]');
    const dialog = gallery.locator("[data-gallery-dialog]");

    await gallery.locator(".gallery-tile").first().click();
    await expect(dialog).toBeVisible();
    await gallery.locator("[data-gallery-next]").click();
    await expect(gallery.locator("[data-gallery-image]")).toHaveAttribute(
      "alt",
      "Two",
    );
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(gallery.locator(".gallery-tile").first()).toBeFocused();
  });
}

test("lightbox carousel reveals and selects overflowing thumbnails", async ({
  page,
}) => {
  await page.setViewportSize({
    width: viewportWidths.tablet,
    height: viewportHeights.phone,
  });
  await page.goto("/projects/synthetic-project-2/");
  const gallery = page.locator('[data-gallery-layout="tiles"]').first();
  await gallery.locator('[data-gallery-view-button="tiles"]').click();
  await gallery
    .locator(".media-gallery-view-tiles .gallery-tile")
    .first()
    .click();
  const dialog = gallery.locator("[data-gallery-dialog]");
  const controls = dialog.locator(".card-carousel-controls");
  await expect(controls).toHaveCount(0);
  const viewport = dialog.locator(".card-carousel-viewport");
  const carousel = dialog.locator(".card-carousel");
  await expect(carousel).toHaveCSS("border-top-width", "1px");
  await expect(carousel).toHaveCSS("border-top-left-radius", "16px");
  const viewportWidth = await viewport.evaluate((node) => node.clientWidth);
  const carouselWidth = await carousel.evaluate((node) => node.clientWidth);
  expect(viewportWidth).toBeGreaterThan(carouselWidth - 30);
  const last = dialog.locator('[data-gallery-lightbox-thumb="8"]');
  await last.scrollIntoViewIfNeeded();
  await last.click();
  await expect(last).toHaveAttribute("aria-current", "true");
  await expect(last).toHaveCSS("border-top-width", "0px");
  await expect(last).toHaveCSS("padding-top", "0px");
  await expect(last).toHaveCSS("outline-width", "3px");
  await expect(last).toHaveCSS("outline-offset", "2px");
  await expect(dialog.locator("[data-gallery-image]")).toHaveAttribute(
    "alt",
    "Gallery image nine",
  );
  await expect(dialog.locator("figcaption")).toHaveCount(0);
  await last.focus();
  await page.keyboard.press("Tab");
  await expect(dialog.locator("[data-gallery-close]")).toBeFocused();
});

test("lightbox desktop thumbnails use the full carousel width", async ({
  page,
}) => {
  await page.setViewportSize({
    width: viewportWidths.desktopSample,
    height: viewportHeights.standard,
  });
  await page.goto("/projects/synthetic-project-2/");
  const gallery = page.locator('[data-gallery-layout="tiles"]').first();
  await gallery
    .locator(".media-gallery-view-carousel .gallery-tile")
    .first()
    .click();
  const dialog = gallery.locator("[data-gallery-dialog]");
  const controls = dialog.locator(".card-carousel-controls");
  await expect(controls).toHaveCount(0);
  const viewport = dialog.locator(".card-carousel-viewport");
  const carousel = dialog.locator(".card-carousel");
  await expect(carousel).toHaveCSS("border-top-width", "1px");
  await expect(carousel).toHaveCSS("border-top-left-radius", "16px");
  expect(await viewport.evaluate((node) => node.clientWidth)).toBeGreaterThan(
    (await carousel.evaluate((node) => node.clientWidth)) - 30,
  );
  const last = dialog.locator('[data-gallery-lightbox-thumb="8"]');
  await last.scrollIntoViewIfNeeded();
  await last.click();
  await expect(last).toHaveAttribute("aria-current", "true");
});

test("lightbox controls remain reachable in a short tablet viewport", async ({
  page,
}) => {
  await page.setViewportSize({
    width: viewportWidths.tablet,
    height: viewportHeights.short,
  });
  await page.goto("/projects/synthetic-project-2/");
  const gallery = page.locator('[data-gallery-layout="tiles"]').first();
  await gallery.locator('[data-gallery-view-button="tiles"]').click();
  await gallery
    .locator(".media-gallery-view-tiles .gallery-tile")
    .first()
    .click();
  const dialog = gallery.locator("[data-gallery-dialog]");
  await expect(dialog.locator("[data-gallery-close]")).toBeInViewport();
  await expect(
    dialog.locator('[data-gallery-lightbox-thumb="0"]'),
  ).toBeInViewport();
  await dialog.locator("[data-gallery-close]").focus();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.locator("[data-gallery-image]")).toHaveAttribute(
    "alt",
    "Gallery image two",
  );
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});
