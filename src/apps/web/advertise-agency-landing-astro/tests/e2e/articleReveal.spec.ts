import { viewportWidths, viewportHeights } from "./viewportSizes";
// Article reveal preserves initial content and reveals blocks once on scroll.
import { expect, test } from "./fixtures";

test("project blocks reveal once on scroll", async ({ page }) => {
  await page.goto("/projects/2/");
  const blocks = page.locator(".content-blocks > .content-block");
  await expect(blocks.first()).toBeVisible();
  const index = await blocks.evaluateAll((items) =>
    items.findIndex(
      (item) => item.getAttribute("data-reveal-state") === "pending",
    ),
  );
  expect(index).toBeGreaterThanOrEqual(0);
  const block = blocks.nth(index);
  await block.scrollIntoViewIfNeeded();
  await expect(block).toHaveAttribute("data-reveal-state", "revealed");
  await expect(block).toHaveCSS("transition-delay", "0.2s");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(block).toHaveAttribute("data-reveal-state", "revealed");
});

test("service article remains readable on load", async ({ page }) => {
  await page.goto("/services/svetovye-bukvy/");
  await expect(page.locator(".content-block").first()).toBeVisible();
});

test("article remains visible without an observer", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "IntersectionObserver", { value: undefined });
  });
  await page.goto("/projects/2/");
  await expect(page.locator(".content-block[data-reveal-state]")).toHaveCount(
    0,
  );
});

test("article remains visible with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projects/2/");
  await expect(page.locator(".content-block[data-reveal-state]")).toHaveCount(
    0,
  );
});

for (const path of ["/projects/2/", "/services/svetovye-bukvy/"]) {
  for (const effect of ["fade", "slide-up", "off"]) {
    test(`${path} supports ${effect} reveal`, async ({ page }) => {
      await page.setViewportSize({
        width: viewportWidths.tablet,
        height: viewportHeights.veryShort,
      });
      await page.route(`**${path}`, async (route) => {
        const response = await route.fetch();
        const body = (await response.text()).replace(
          'data-article-reveal="fade"',
          `data-article-reveal="${effect}"`,
        );
        await route.fulfill({ response, body });
      });
      await page.goto(path);
      await expect(page.locator(".content-blocks")).toHaveAttribute(
        "data-article-reveal",
        effect,
      );
      const blocks = page.locator(".content-blocks > .content-block");
      if (effect === "off") {
        await expect(
          page.locator('.content-block[data-reveal-state="pending"]'),
        ).toHaveCount(0);
        await expect(blocks.first()).toBeVisible();
        return;
      }
      const index = await blocks.evaluateAll((items) =>
        items.findIndex(
          (item) => item.getAttribute("data-reveal-state") === "pending",
        ),
      );
      expect(index).toBeGreaterThanOrEqual(0);
      const pending = blocks.nth(index);
      await expect(pending).toHaveAttribute("data-reveal-state", "pending");
      await expect(pending).toHaveCSS("opacity", "0");
      const transform = await pending.evaluate(
        (block) => getComputedStyle(block).transform,
      );
      expect(transform === "none").toBe(effect === "fade");
      await pending.scrollIntoViewIfNeeded();
      await expect(pending).toHaveAttribute("data-reveal-state", "revealed");
    });
  }
}

test("fragment navigation immediately reveals a pending block", async ({
  page,
}) => {
  await page.goto("/projects/2/");
  const blocks = page.locator(".content-blocks > .content-block");
  const index = await blocks.evaluateAll((items) =>
    items.findIndex(
      (item) => item.getAttribute("data-reveal-state") === "pending",
    ),
  );
  expect(index).toBeGreaterThanOrEqual(0);
  const target = blocks.nth(index);
  await target.evaluate((block) => {
    block.id = "reveal-test-target";
    const link = document.createElement("a");
    link.href = "#reveal-test-target";
    link.textContent = "Go to block";
    document.body.prepend(link);
  });
  await page.getByRole("link", { name: "Go to block" }).click();
  await expect(target).not.toHaveAttribute("data-reveal-state", "pending");
  await expect(target).toHaveCSS("opacity", "1");
  await expect(target).toHaveCSS("transition-duration", "0s");
});

test("article content is visible without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4327/projects/2/");
  await expect(page.locator(".content-block").first()).toBeVisible();
  await expect(page.locator(".content-block[data-reveal-state]")).toHaveCount(
    0,
  );
  await context.close();
});
