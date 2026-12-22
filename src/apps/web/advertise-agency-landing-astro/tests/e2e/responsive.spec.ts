import { viewportWidths, viewportHeights } from "./viewportSizes";
// Browser contracts for responsive routes and failed image geometry.
import { expect, test } from "./fixtures";
import { viewportQueries } from "@/styles/viewportBreakpoints.mjs";

const routes = [
  "/",
  "/projects/",
  "/projects/synthetic-project-1/",
  "/services/neon/",
];
const widths = [
  viewportWidths.narrow,
  viewportWidths.mobile,
  viewportWidths.largeDesktop,
];
const themes = ["light", "dark"] as const;
const CENTER_ALIGNMENT_TOLERANCE_PX = 1;
const VERSIONED_FAVICON_PATH = /\/favicon\.[a-f0-9]{16}(?:\.[^/]+)?\.svg$/;

for (const [width, mode, columns] of [
  [viewportWidths.legacyTablet, "mobile", 1],
  [viewportWidths.mobileMax, "mobile", 1],
  [viewportWidths.tablet, "tablet", 2],
  [viewportWidths.tabletMax, "tablet", 3],
  [viewportWidths.desktop, "desktop", 3],
  [viewportWidths.desktopMax, "desktop", 3],
  [viewportWidths.desktopWide, "desktop", 3],
] as const) {
  test(`viewport mode at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: viewportHeights.standard });
    await page.goto("/");
    const matches = await page.evaluate(
      (queries) =>
        Object.fromEntries(
          Object.entries(queries).map(([name, query]) => [
            name,
            matchMedia(query).matches,
          ]),
        ),
      viewportQueries,
    );
    expect(
      [matches.mobile, matches.tablet, matches.desktop].filter(Boolean),
    ).toHaveLength(1);
    expect(matches[mode]).toBe(true);
    expect(matches.desktopWide).toBe(width >= viewportWidths.desktopWide);
    await expect(page.locator(".projects-grid")).toHaveCSS(
      "grid-template-columns",
      new RegExp(`^(?:[^ ]+ ){${columns - 1}}[^ ]+$`),
    );
    if (mode === "tablet") {
      await page.goto("/__e2e/services-catalog/");
      const grid = page.locator("#services .catalog-grid");
      const cards = grid.locator(".catalog-item article");
      await expect(grid).toHaveCSS("grid-template-columns", /^\S+ \S+$/);
      await expect(cards).toHaveCount(5);
      const gridBox = await grid.boundingBox();
      const firstCard = await cards.nth(0).boundingBox();
      const secondCard = await cards.nth(1).boundingBox();
      const lastCard = await cards.last().boundingBox();
      expect(gridBox).not.toBeNull();
      expect(firstCard).not.toBeNull();
      expect(secondCard).not.toBeNull();
      expect(lastCard).not.toBeNull();
      expect(firstCard!.width).toBeCloseTo(secondCard!.width, 0);
      expect(secondCard!.x).toBeGreaterThan(firstCard!.x);
      expect(secondCard!.y).toBeCloseTo(firstCard!.y, 0);
      expect(lastCard!.width).toBeCloseTo(gridBox!.width, 0);
      expect(lastCard!.y).toBeGreaterThan(firstCard!.y);
      await page.goto("/");
    }
    await expect(page.locator(".desktop-navigation")).toBeVisible({
      visible: mode !== "mobile",
    });
  });
}

test("fractional viewport widths partition modes and apply CSS", async ({
  page,
}) => {
  await page.goto("/");
  const results = await page.evaluate(
    async (queries) => {
      const frame = document.createElement("iframe");
      frame.style.border = "0";
      document.body.append(frame);
      const style = frame.contentDocument!.createElement("style");
      style.textContent = `@media ${queries.media.mobile} { body { color: rgb(1, 2, 3); } }`;
      frame.contentDocument!.head.append(style);
      const values = [];
      for (const width of [
        queries.tabletMin - 0.75,
        queries.tabletMin,
        queries.desktopMin - 0.75,
        queries.desktopMin,
      ]) {
        frame.style.width = `${width}px`;
        const win = frame.contentWindow!;
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => resolve()),
        );
        values.push([
          win.matchMedia(queries.media.mobile).matches,
          win.matchMedia(queries.media.tablet).matches,
          win.matchMedia(queries.media.desktop).matches,
          win.getComputedStyle(win.document.body).color === "rgb(1, 2, 3)",
        ]);
      }
      frame.remove();
      return values;
    },
    {
      media: viewportQueries,
      tabletMin: viewportWidths.tablet,
      desktopMin: viewportWidths.desktop,
    },
  );
  expect(results).toEqual([
    [true, false, false, true],
    [false, true, false, false],
    [false, true, false, false],
    [false, false, true, false],
  ]);
});

for (const colorScheme of themes) {
  test(`article reflows at 200% text in ${colorScheme}`, async ({ page }) => {
    await page.setViewportSize({
      width: viewportWidths.narrow,
      height: viewportHeights.standard,
    });
    await page.emulateMedia({ colorScheme });
    await page.goto("/projects/synthetic-project-1/");
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "200%";
    });
    await expect(page.locator("article:has(.project-detail)")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    ).toBe(true);
  });
}

for (const route of routes) {
  for (const width of widths) {
    for (const colorScheme of themes) {
      test(`${route} at ${width}px ${colorScheme}`, async ({ page }) => {
        await page.setViewportSize({ width, height: viewportHeights.standard });
        await page.emulateMedia({
          colorScheme,
          reducedMotion: "reduce",
        });
        await page.goto(route);

        if (route === "/") {
          const banner = page.locator("#cookie-banner");
          if (await banner.isVisible()) {
            await banner.locator('[data-cookie-choice="declined"]').click();
          }
          const stats = page.locator("#about dl");
          await expect(stats).toHaveCSS("grid-auto-flow", "row");
          const columns = await stats.evaluate((list) =>
            getComputedStyle(list).gridTemplateColumns.split(" "),
          );
          expect(columns).toHaveLength(
            width === viewportWidths.largeDesktop ? 3 : 1,
          );

          const action = page.locator("#projects .site-section-action");
          const button = action.locator('a[href="/projects/"]');
          const [actionBounds, buttonBounds] = await Promise.all([
            action.boundingBox(),
            button.boundingBox(),
          ]);
          if (!actionBounds || !buttonBounds) {
            throw new Error("Project catalogue action has no layout box");
          }
          expect(
            Math.abs(
              actionBounds.x +
                actionBounds.width / 2 -
                buttonBounds.x -
                buttonBounds.width / 2,
            ),
          ).toBeLessThan(CENTER_ALIGNMENT_TOLERANCE_PX);
        }

        await expect(page.locator("main")).toBeVisible();
        await expect(page.locator("main h1")).toHaveCount(1);
        await expect
          .poll(() =>
            page.evaluate(
              () =>
                document.documentElement.scrollWidth <=
                document.documentElement.clientWidth + 1,
            ),
          )
          .toBe(true);

        const footer = page.locator("footer");
        await footer.scrollIntoViewIfNeeded();
        await expect(footer).toBeVisible();
      });
    }
  }
}

test("homepage keeps configured surfaces and shared action spacing", async ({
  page,
}) => {
  await page.setViewportSize({
    width: viewportWidths.desktopSample,
    height: viewportHeights.desktop,
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const actionSelectors = [
    "#projects .site-section-action",
    "#ordering-process .site-section-action",
    "#production-and-guarantees .site-section-action",
    "#faq .site-section-action",
  ];
  const actionMargins = [];
  for (const selector of actionSelectors) {
    const action = page.locator(selector);
    if (await action.count()) {
      actionMargins.push(
        await action.evaluate((element) => getComputedStyle(element).marginTop),
      );
    }
  }
  expect(actionMargins.length).toBeGreaterThan(0);
  expect(new Set(actionMargins).size).toBe(1);

  const offers = page.locator(".homepage-sections #offers");
  await expect(offers).toBeVisible();
  const shells = page.locator(".homepage-sections .homepage-section-shell");
  const surfacesBefore = await shells.evaluateAll((sections) =>
    sections.map((section) => getComputedStyle(section).backgroundColor),
  );
  const offersIndex = await offers.evaluate((section) =>
    [...section.parentElement!.parentElement!.children].indexOf(
      section.parentElement!,
    ),
  );
  await offers.evaluate((section) => section.parentElement!.remove());
  const surfacesAfter = await shells.evaluateAll((sections) =>
    sections.map((section) => getComputedStyle(section).backgroundColor),
  );
  expect(new Set(surfacesBefore).size).toBeGreaterThan(1);
  expect(surfacesAfter).toEqual(
    surfacesBefore.filter((_, index) => index !== offersIndex),
  );
});

test("article image frames preserve the authored ratio", async ({ page }) => {
  for (const width of [viewportWidths.mobile, viewportWidths.largeDesktop]) {
    await page.setViewportSize({ width, height: viewportHeights.standard });
    for (const [path, selector, expectedRatio] of [
      ["/projects/synthetic-project-1/", "#single-image", 2],
      ["/services/neon/", ".content-image", 2],
    ] as const) {
      await page.goto(path);
      const frame = page.locator(`${selector} .responsive-image-frame`).first();
      if (path === "/projects/synthetic-project-1/") {
        const image = frame.locator("img");
        await expect(image).toHaveAttribute(
          "sizes",
          "(width >= 1024px) min(100vw, calc(70vh * 1.3333333333333333)), " +
            "100vw",
        );
        await expect(image).toHaveJSProperty("complete", true);
        const selection = await image.evaluate((element: HTMLImageElement) => {
          const candidates = element.srcset.split(",").map((candidate) => {
            const [src, size] = candidate.trim().split(/\s+/);
            return {
              src: new URL(src, document.baseURI).href,
              width: +size.slice(0, -1),
            };
          });
          return {
            selected: candidates.find(
              (candidate) => candidate.src === element.currentSrc,
            )?.width,
            largest: Math.max(
              ...candidates.map((candidate) => candidate.width),
            ),
            required: element.getBoundingClientRect().width * devicePixelRatio,
          };
        });
        expect(selection.selected).toBeDefined();
        expect(selection.selected!).toBeGreaterThanOrEqual(
          Math.min(selection.required, selection.largest),
        );
      }
      // Simulate a wide authored image to distinguish its ratio from the crop.
      await frame.evaluate((element) => {
        element.style.setProperty("--media-ratio", "2 / 1");
        const image = element.querySelector("img")!;
        image.removeAttribute("srcset");
        image.width = 800;
        image.height = 400;
        image.src =
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' " +
          "width='800' height='400'%3E%3C/svg%3E";
      });
      const box = await frame.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.width / box!.height).toBeCloseTo(expectedRatio, 2);
    }
  }
});

test("article portraits fit desktop height and retain mobile width", async ({
  page,
}) => {
  for (const width of [viewportWidths.mobile, viewportWidths.largeDesktop]) {
    await page.setViewportSize({ width, height: viewportHeights.standard });
    await page.goto("/projects/synthetic-project-1/");
    const figure = page.locator("#single-image");
    const frame = figure.locator(".responsive-image-frame");
    // Model the ratio and reserved frame of an authored portrait image.
    await figure.evaluate((element) => {
      element.style.setProperty(
        "--content-image-width-limit",
        "calc(70vh * 0.5)",
      );
      const frame = element.querySelector<HTMLElement>(
        ".responsive-image-frame",
      )!;
      frame.style.setProperty("--media-ratio", "1 / 2");
    });
    const box = await frame.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width / box!.height).toBeCloseTo(0.5, 2);
    if (width === viewportWidths.largeDesktop) {
      expect(box!.height).toBeLessThanOrEqual(
        viewportHeights.standard * 0.7 + 1,
      );
    } else {
      const parentWidth = await figure.evaluate(
        (element) => element.parentElement!.getBoundingClientRect().width,
      );
      expect(box!.width).toBeCloseTo(parentWidth, 0);
    }
  }
});

test("failed service image preserves loaded geometry", async ({ page }) => {
  await page.setViewportSize({
    width: viewportWidths.mobile,
    height: viewportHeights.standard,
  });
  await page.emulateMedia({
    colorScheme: "light",
    reducedMotion: "reduce",
  });
  let abortedFaviconPath: string | undefined;
  await page.route("**/*", async (route) => {
    const pathname = new URL(route.request().url()).pathname;
    if (!VERSIONED_FAVICON_PATH.test(pathname)) {
      await route.continue();
      return;
    }
    abortedFaviconPath = pathname;
    await route.abort();
  });
  await page.goto("/services/neon/");
  expect(abortedFaviconPath).toMatch(VERSIONED_FAVICON_PATH);

  const article = page.getByRole("article");
  const image = article.locator('img[alt]:not([alt=""])').first();
  await expect(image).toHaveJSProperty("complete", true);
  await expect(image).toHaveJSProperty("naturalWidth", 0);
  const failedFrame = article.locator(".responsive-image-frame").first();
  const failedBox = await failedFrame.boundingBox();
  if (!failedBox) {
    throw new Error("Failed image has no layout box");
  }
  expect(failedBox.width).toBeGreaterThan(0);
  expect(failedBox.height).toBeGreaterThan(0);
  expect(failedBox.x).toBeGreaterThanOrEqual(-1);
  expect(failedBox.x + failedBox.width).toBeLessThanOrEqual(376);

  const cleanPage = await page.context().newPage();
  await cleanPage.setViewportSize({
    width: viewportWidths.mobile,
    height: viewportHeights.standard,
  });
  await cleanPage.emulateMedia({
    colorScheme: "light",
    reducedMotion: "reduce",
  });
  await cleanPage.goto("/services/neon/");
  const cleanArticle = cleanPage.getByRole("article");
  const cleanImage = cleanArticle.locator('img[alt]:not([alt=""])').first();
  await expect(cleanImage).toHaveJSProperty("complete", true);
  await expect
    .poll(() =>
      cleanImage.evaluate(
        (element) => (element as HTMLImageElement).naturalWidth,
      ),
    )
    .toBeGreaterThan(0);
  const cleanFrame = cleanArticle.locator(".responsive-image-frame").first();
  const cleanBox = await cleanFrame.boundingBox();
  if (!cleanBox) {
    throw new Error("Loaded image has no layout box");
  }
  expect(cleanBox.width).toBeGreaterThan(0);
  expect(cleanBox.height).toBeGreaterThan(0);
  expect(failedBox.width).toBeCloseTo(cleanBox.width, 0);
  expect(failedBox.height).toBeCloseTo(cleanBox.height, 0);
  await cleanPage.close();
});

test("image state follows source failures and recovery", async ({ page }) => {
  await page.goto("/services/neon/");
  const frame = page
    .getByRole("article")
    .locator(".responsive-image-frame")
    .first();
  const image = frame.locator("img");
  await expect(frame).toHaveAttribute("data-image-state", "loaded");
  await image.evaluate((element: HTMLImageElement) => {
    element.removeAttribute("srcset");
    element.src = "/missing-image-for-test.webp";
  });
  await expect(frame).toHaveAttribute("data-image-state", "error");
  await image.evaluate((element: HTMLImageElement) => {
    element.src = "/favicon.svg";
  });
  await expect(frame).toHaveAttribute("data-image-state", "loaded");
});

test.describe("responsive images without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("lazy images remain visible", async ({ page }) => {
    const imageResponse = page.waitForResponse((response) =>
      VERSIONED_FAVICON_PATH.test(new URL(response.url()).pathname),
    );
    await page.goto("/services/neon/");
    const frame = page
      .getByRole("article")
      .locator(".responsive-image-frame")
      .first();
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("data-image-state", "idle");
    await expect(frame.locator("[data-image-skeleton]")).toBeHidden();
    expect((await imageResponse).ok()).toBe(true);
    await expect(frame.locator("img")).toBeVisible();
  });
});

test.describe("pricing images at high pixel density", () => {
  test.use({ deviceScaleFactor: 2 });

  for (const width of [
    viewportWidths.legacyTablet,
    viewportWidths.largeDesktop,
  ]) {
    test(`chooses a suitable candidate at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: viewportHeights.desktop });
      await page.goto("/");
      const image = page.locator(".pricing-photo img[srcset]").first();
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate((item: HTMLImageElement) => item.naturalWidth),
        )
        .toBeGreaterThan(0);
      const result = await image.evaluate((item: HTMLImageElement) => {
        const candidates = item.srcset.split(",").map((candidate) => {
          const [url, descriptor] = candidate.trim().split(/\s+/);
          return { url, width: Number(descriptor!.slice(0, -1)) };
        });
        const selected = candidates.find((candidate) =>
          item.currentSrc.endsWith(candidate.url!),
        );
        return {
          slot: item.getBoundingClientRect().width,
          selected: selected?.width,
          widths: candidates.map((candidate) => candidate.width),
        };
      });
      const needed = result.slot * 2;
      const suitable = result.widths.find((candidate) => candidate >= needed);
      expect(result.selected).toBe(suitable ?? result.widths.at(-1));
    });
  }
});
