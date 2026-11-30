import { viewportWidths, viewportHeights } from "../viewportSizes";
// Verify the reusable carousel through the published offers section.
import { blockExternalRequests, expect, test } from "../fixtures";

test("renders slides once and shows the first without JS", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  await blockExternalRequests(context);
  const page = await context.newPage();
  await page.goto("/");

  const carousel = page.locator("#offers cylinder-carousel");
  await expect(carousel.locator("[data-cylinder-slide]")).toHaveCount(8);
  await expect(carousel.locator("[data-cylinder-slide]").first()).toBeVisible();
  await expect(carousel.locator("[data-cylinder-slide]").nth(1)).toBeHidden();
  await expect(
    carousel.locator("[data-cylinder-slide]").first().locator("a"),
  ).toHaveAttribute("href", "/#order-inquiry");
  await expect(carousel.locator(".cylinder-controls")).toBeHidden();
  await context.close();
});

test("keeps CTA usable after artwork fails without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  await blockExternalRequests(context);
  const page = await context.newPage();
  await page.goto("/");
  const firstSlide = page.locator("#offers [data-cylinder-slide]").first();
  const image = firstSlide.locator("img");
  await image.evaluate((element) => {
    const img = element as HTMLImageElement;
    img
      .closest("picture")
      ?.querySelectorAll("source")
      .forEach((source) => source.removeAttribute("srcset"));
    img.removeAttribute("srcset");
    img.src = "/missing-offer-artwork.jpg";
  });
  await expect
    .poll(() =>
      image.evaluate((element) => {
        const img = element as HTMLImageElement;
        return { complete: img.complete, naturalWidth: img.naturalWidth };
      }),
    )
    .toEqual({ complete: true, naturalWidth: 0 });
  await expect(firstSlide.locator(".offers-track-link")).toHaveAttribute(
    "href",
    "/#order-inquiry",
  );
  await expect(firstSlide.locator(".offers-track-link")).toBeVisible();
  await context.close();
});

test("selects and decodes artwork at each breakpoint", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const mediaRequests = new Set<string>();
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.pathname === "/favicon.svg" && url.search) {
      mediaRequests.add(url.pathname + url.search);
    }
  });
  await page.setViewportSize({
    width: viewportWidths.narrow,
    height: viewportHeights.desktop,
  });
  await page.goto("/");
  const carousel = page.locator("#offers cylinder-carousel");
  const slides = carousel.locator("[data-cylinder-slide]");
  for (const width of [
    viewportWidths.narrow,
    viewportWidths.mobile,
    viewportWidths.mobileMax,
    viewportWidths.tablet,
    viewportWidths.desktopSample,
  ]) {
    await page.setViewportSize({ width, height: viewportHeights.desktop });
    await expect(slides).toHaveCount(8);
    await expect(carousel).toHaveAttribute("data-ready", "true");
    const image = slides.first().locator("img");
    await expect(image).toHaveCSS("object-fit", "contain");
    const variant = width < viewportWidths.tablet ? "mobile" : "desktop";

    await expect
      .poll(() =>
        page.evaluate(
          () =>
            document.querySelector<HTMLImageElement>(
              "#offers [data-cylinder-slide] img",
            )?.currentSrc ?? "",
        ),
      )
      .toContain(`/favicon.svg?${variant}=1`);
    expect(mediaRequests.has(`/favicon.svg?${variant}=1`)).toBe(true);
    const decoded = await page.evaluate(async () => {
      const img = document.querySelector<HTMLImageElement>(
        "#offers [data-cylinder-slide] img",
      );
      if (!img) {
        return false;
      }
      try {
        await img.decode();
        return img.naturalWidth > 0 && img.naturalHeight > 0;
      } catch {
        return false;
      }
    });
    expect(decoded).toBe(true);
    await expect(slides.first().locator(".offers-track-link")).toBeVisible();
  }
});

test("keeps offer dots and caption plates visible in both themes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const theme of ["light", "dark"]) {
    await page.goto("/");
    await page.locator("html").evaluate((root, value) => {
      root.setAttribute("data-theme", value);
    }, theme);
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    const surfaces = await page.locator("#offers").evaluate((root) => {
      const dot = root.querySelector<HTMLElement>(".cylinder-dot");
      const caption = root.querySelector<HTMLElement>(".offers-track-copy p");
      const probe = document.createElement("span");
      probe.style.color = "var(--color-primary)";
      root.append(probe);
      const primaryColor = getComputedStyle(probe).color;
      probe.remove();
      return {
        dotColor: dot && getComputedStyle(dot).color,
        arrowColor: getComputedStyle(
          root.querySelector<HTMLElement>(".cylinder-arrow")!,
        ).color,
        primaryColor,
        captionColor: caption && getComputedStyle(caption).color,
        captionBackground: caption && getComputedStyle(caption).backgroundColor,
      };
    });

    expect(surfaces.dotColor).toBe(surfaces.primaryColor);
    expect(surfaces.arrowColor).toBe(
      (page.viewportSize()?.width ?? 0) >= viewportWidths.tablet
        ? "rgb(255, 255, 255)"
        : surfaces.primaryColor,
    );
    expect(surfaces.captionColor).toBe("rgb(255, 255, 255)");
    expect(surfaces.captionBackground).not.toBe("rgba(0, 0, 0, 0)");
    expect(surfaces.captionBackground).not.toBe("rgb(255, 255, 255)");
  }
});

test("keeps the mobile offer action above the wrapped dots", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [
    viewportWidths.narrow,
    viewportWidths.mobile,
    viewportWidths.mobileMax,
  ]) {
    await page.setViewportSize({ width, height: viewportHeights.desktop });
    await page.goto("/");
    const active = page.locator(
      '#offers [data-cylinder-slide][data-active="true"]',
    );
    await expect(active.locator(".offers-track-copy p")).toHaveCSS(
      "display",
      "none",
    );
    const action = active.locator(".offers-track-link");
    const dots = page.locator("#offers .cylinder-dots");
    const actionBounds = await action.boundingBox();
    const dotBounds = await dots.boundingBox();

    expect(actionBounds).not.toBeNull();
    expect(dotBounds).not.toBeNull();
    expect(actionBounds!.y + actionBounds!.height).toBeLessThan(dotBounds!.y);
    const primaryColor = await page.locator("#offers").evaluate((root) => {
      const probe = document.createElement("span");
      probe.style.color = "var(--color-primary)";
      root.append(probe);
      const color = getComputedStyle(probe).color;
      probe.remove();
      return color;
    });
    const arrow = page.locator("#offers .cylinder-arrow").first();
    await expect(arrow).toHaveCSS("color", primaryColor);
    await expect(arrow).toHaveCSS("border-radius", "0px");
  }
});

test("keeps large text inside short desktop frames", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const viewports = [
    { width: viewportWidths.tablet, height: viewportHeights.desktop },
    {
      width: viewportWidths.desktopSample,
      height: viewportHeights.shortDesktop,
    },
    { width: viewportWidths.largeDesktop, height: viewportHeights.desktop },
  ];
  await page.setViewportSize({
    width: viewportWidths.tablet,
    height: viewportHeights.desktop,
  });
  await page.goto("/");
  const decline = page.locator('[data-cookie-choice="declined"]');
  if (await decline.isVisible()) {
    await decline.click();
  }
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "200%";
    });
    const carousel = page.locator("#offers cylinder-carousel");
    await carousel.scrollIntoViewIfNeeded();
    const active = carousel.locator(
      '[data-cylinder-slide][data-active="true"]',
    );
    const image = active.locator("img");
    await expect(image).toHaveCSS("object-fit", "contain");
    const bounds = await carousel.evaluate((root) => {
      const card = root.querySelector<HTMLElement>(
        '[data-cylinder-slide][data-active="true"] .offers-track-card',
      );
      const action = card?.querySelector<HTMLElement>(".offers-track-link");
      const dots = root.querySelector<HTMLElement>(".cylinder-dots");
      const rect = (element: HTMLElement | null | undefined) => {
        if (!element) {
          return undefined;
        }
        const { left, right, top, bottom } = element.getBoundingClientRect();
        return { left, right, top, bottom };
      };
      return {
        card: rect(card),
        action: rect(action),
        dots: rect(dots),
        documentWidth: document.documentElement.scrollWidth,
      };
    });

    expect(bounds.documentWidth).toBeLessThanOrEqual(viewport.width);
    expect(bounds.card).not.toBeUndefined();
    expect(bounds.action).not.toBeUndefined();
    expect(bounds.dots).not.toBeUndefined();
    expect(bounds.action!.left).toBeGreaterThanOrEqual(bounds.card!.left);
    expect(bounds.action!.right).toBeLessThanOrEqual(bounds.card!.right);
    expect(bounds.action!.bottom).toBeLessThan(bounds.dots!.top);
    expect(bounds.dots!.bottom).toBeLessThanOrEqual(bounds.card!.bottom + 1);
  }
});

test("moves existing slides with keyboard and pointer controls", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const carousel = page.locator("#offers cylinder-carousel");
  const slides = carousel.locator("[data-cylinder-slide]");
  const next = carousel.locator("[data-cylinder-next]");
  const dots = carousel.locator("[data-cylinder-index]");
  const firstSlide = slides.nth(0);
  await firstSlide.evaluate((slide) => {
    slide.dataset.testState = "preserved";
  });

  await expect(carousel).toHaveAttribute("data-ready", "true");
  await expect(slides).toHaveCount(8);
  await carousel.focus();
  await page.keyboard.press("ArrowRight");
  await expect(slides.nth(1)).toHaveAttribute("data-active", "true");
  await expect(dots.nth(1)).toHaveAttribute("aria-current", "true");
  await expect(carousel.locator('[role="status"]')).toHaveText(/2.*8/);
  await expect(firstSlide).toHaveAttribute("data-test-state", "preserved");
  await expect(slides.nth(0)).toHaveAttribute("aria-hidden", "true");
  await expect(slides.nth(0)).toHaveAttribute("inert", "");
  await expect(slides.nth(0).locator("a")).toHaveCount(1);
  await slides
    .nth(0)
    .locator("a")
    .evaluate((link: HTMLElement) => link.focus());
  await expect(slides.nth(0).locator("a")).not.toBeFocused();

  await dots.nth(7).click();
  await expect(slides.nth(7)).toHaveAttribute("data-active", "true");
  await expect(slides.nth(7)).toHaveCSS("transition", /^none/);
  await expect(next).toHaveCSS("opacity", "0.55");
  const nextBounds = await next.boundingBox();
  if (!nextBounds) {
    throw new Error("The next carousel control should be visible");
  }
  await page.mouse.move(
    nextBounds.x + nextBounds.width / 2,
    nextBounds.y + nextBounds.height / 2,
  );
  await expect(next).toHaveCSS("opacity", "1");
  const primaryColor = await page.locator("#offers").evaluate((root) => {
    const probe = document.createElement("span");
    probe.style.color = "var(--color-primary)";
    root.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  });
  await expect(next).toHaveCSS("background-color", primaryColor);
  await page.mouse.down();
  await expect(next).toHaveCSS("background-color", primaryColor);
  await page.mouse.up();
  await expect(slides.nth(0)).toHaveAttribute("data-active", "true");
});

test("hides desktop arrows outside the carousel", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({
    width: viewportWidths.desktopSample,
    height: viewportHeights.desktop,
  });
  await page.goto("/");
  const carousel = page.locator("#offers cylinder-carousel");
  const next = carousel.locator("[data-cylinder-next]");
  await expect(carousel).toHaveAttribute("data-ready", "true");

  await page.mouse.move(0, 0);
  await expect(next).toHaveCSS("opacity", "0");
  await carousel.hover();
  await expect(next).toHaveCSS("opacity", "0.55");
  await next.hover();
  await expect(next).toHaveCSS("opacity", "1");
  await next.focus();
  await expect(next).toHaveCSS("opacity", "1");
});

test("touch users can advance to the next offer", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: viewportWidths.mobile, height: viewportHeights.phone },
    hasTouch: true,
  });
  await blockExternalRequests(context);
  const page = await context.newPage();
  await page.goto("/");
  const carousel = page.locator("#offers cylinder-carousel");
  const next = carousel.locator("[data-cylinder-next]");
  const slides = carousel.locator("[data-cylinder-slide]");
  await expect(carousel).toHaveAttribute("data-ready", "true");
  const primaryColor = await page.locator("#offers").evaluate((root) => {
    const probe = document.createElement("span");
    probe.style.color = "var(--color-primary)";
    root.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  });
  await expect(next).toHaveCSS("color", primaryColor);
  const bounds = await next.boundingBox();
  if (!bounds) {
    throw new Error("The mobile next arrow should have visible bounds");
  }
  await page.touchscreen.tap(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height / 2,
  );
  await expect(slides.nth(1)).toHaveAttribute("data-active", "true");
  await context.close();
});

test("keeps mobile previews hidden and frame within the viewport", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const carousel = page.locator("#offers cylinder-carousel");
  for (const width of [
    viewportWidths.mobileWide,
    viewportWidths.tablet,
    viewportWidths.desktop,
    viewportWidths.largeDesktop,
  ]) {
    await page.setViewportSize({ width, height: viewportHeights.desktop });
    await page.goto("/");
    await expect(carousel).toHaveAttribute("data-ready", "true");
    const measurements = await carousel.evaluate((root) => {
      const frame = root.getBoundingClientRect();
      const active = root.querySelector<HTMLElement>(
        '[data-cylinder-slide][data-active="true"]',
      );
      const bounds = active?.getBoundingClientRect();
      return {
        frameWidth: frame.width,
        activeWidth: bounds?.width ?? 0,
        activeTop: bounds?.top ?? 0,
        activeBottom: bounds?.bottom ?? 0,
        viewport: innerWidth,
        frameHeight: frame.height,
        headerHeight:
          document.querySelector(".site-header")?.getBoundingClientRect()
            .height ?? 0,
        bottomHeight:
          document.querySelector(".mobile-bottom-nav")?.getBoundingClientRect()
            .height ?? 0,
        viewportHeight: innerHeight,
      };
    });
    expect(measurements.frameWidth).toBeLessThanOrEqual(width);
    expect(measurements.activeWidth).toBeGreaterThan(0);
    expect(measurements.activeTop).toBeGreaterThanOrEqual(0);
    expect(measurements.activeBottom).toBeLessThanOrEqual(10000);
    if (width < viewportWidths.tablet) {
      expect(measurements.activeWidth).toBe(measurements.frameWidth);
      expect(measurements.frameHeight).toBeLessThanOrEqual(
        measurements.viewportHeight -
          measurements.headerHeight -
          measurements.bottomHeight,
      );
    }
  }
});

test("follows horizontal pointer movement and clears text selection", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const carousel = page.locator("#offers cylinder-carousel");
  const active = carousel.locator('[data-cylinder-slide][data-active="true"]');
  const bounds = await active.boundingBox();
  await expect(carousel).toHaveCSS("cursor", "grab");
  if (!bounds) {
    throw new Error("The active carousel slide should have visible bounds");
  }
  const startX = bounds.x + bounds.width / 2;
  const startY = bounds.y + bounds.height / 2;
  await active.evaluate((slide) => {
    const range = document.createRange();
    range.selectNodeContents(slide);
    window.getSelection()?.addRange(range);
  });
  await page.mouse.move(startX, startY);
  await page.mouse.down();
  await expect(carousel).toHaveCSS("cursor", "grabbing");
  await page.mouse.move(startX - 60, startY);
  await expect(carousel).toHaveAttribute("data-swiping", "true");
  await expect
    .poll(() => page.evaluate(() => window.getSelection()?.toString()))
    .toBe("");
  await expect(active).toHaveCSS("user-select", "none");
  await expect(active).toHaveCSS("transform", /matrix\(/);
  await page.mouse.up();
  await expect(
    carousel.locator('[data-cylinder-slide][data-active="true"]'),
  ).toHaveCount(1);
});

test("wraps without shifting the image inside the active card", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const carousel = page.locator("#offers cylinder-carousel");
  const slides = carousel.locator("[data-cylinder-slide]");
  const previous = carousel.locator("[data-cylinder-prev]");
  const next = carousel.locator("[data-cylinder-next]");
  await expect(carousel).toHaveAttribute("data-ready", "true");

  await previous.click();
  await expect(slides.nth(7)).toHaveAttribute("data-active", "true");
  await expect
    .poll(() => slides.nth(7).getAttribute("style"))
    .toContain("transition: none");

  await next.click();
  await expect(slides.nth(0)).toHaveAttribute("data-active", "true");
  await expect
    .poll(() => slides.nth(0).getAttribute("style"))
    .toContain("transition: none");
  const geometry = await slides.nth(0).evaluate((slide) => {
    const card = slide.querySelector<HTMLElement>(".offers-track-card");
    const image = slide.querySelector<HTMLImageElement>("img");
    const cardBounds = card?.getBoundingClientRect();
    const imageBounds = image?.getBoundingClientRect();
    return {
      cardX: cardBounds?.x,
      imageX: imageBounds?.x,
      cardWidth: cardBounds?.width,
      imageWidth: imageBounds?.width,
    };
  });
  expect(geometry.imageX).toBe(geometry.cardX);
  expect(geometry.imageWidth).toBe(geometry.cardWidth);
});
