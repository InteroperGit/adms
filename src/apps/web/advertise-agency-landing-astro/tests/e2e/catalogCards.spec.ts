import { expect, test } from "./fixtures";

test("article catalog reaches the last card on mobile", async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== "chromium", "CDP touch requires Chromium");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects/1/");
  const viewport = page.locator("#e2e-catalog-cards .card-carousel-viewport");
  const cards = viewport.locator(".card-carousel-track > *");
  await expect(cards).toHaveCount(2);
  await viewport.scrollIntoViewIfNeeded();
  const bounds = await viewport.boundingBox();
  if (!bounds) {
    throw new Error("Carousel viewport is not visible");
  }
  const y = bounds.y + bounds.height / 2;
  const touch = await page.context().newCDPSession(page);
  await touch.send("Emulation.setTouchEmulationEnabled", { enabled: true });
  const point = (x: number) => ({ x, y, id: 1 });
  await touch.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [point(bounds.x + bounds.width - 30)],
  });
  await touch.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [point(bounds.x + 30)],
  });
  await touch.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await touch.detach();
  await expect
    .poll(async () =>
      cards.last().evaluate((card) => {
        const viewport = card.closest(".card-carousel-viewport")!;
        const gutter = parseFloat(
          getComputedStyle(viewport).scrollPaddingRight,
        );
        return Math.abs(
          viewport.getBoundingClientRect().right -
            gutter -
            card.getBoundingClientRect().right,
        );
      }),
    )
    .toBeLessThanOrEqual(2);
});
