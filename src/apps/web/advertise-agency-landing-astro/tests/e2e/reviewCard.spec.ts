// Exercise the standalone review in the isolated browser fixture.
import { expect, test } from "./fixtures";

for (const colorScheme of ["light", "dark"] as const) {
  test(`review card hover in ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: "no-preference" });
    await page.goto("/__e2e/review/");
    const review = page.locator("figure.review-card");
    const resting = await review.evaluate((card) => {
      return getComputedStyle(card).backgroundColor;
    });
    await expect(review.locator(":scope > figcaption")).toBeVisible();

    await review.hover();
    await expect(review).toHaveCSS("transform", /matrix\(.*-2\)$/);
    await expect(review).toHaveCSS("background-color", resting);

    await page.mouse.move(0, 0);
    await expect(review).toHaveCSS("transform", "none");
    await expect(review).toHaveCSS("background-color", resting);
  });
}

test("keeps review attribution when its external portrait is blocked", async ({
  page,
}) => {
  await page.goto("/__e2e/review/");
  const review = page.locator("figure.review-card");
  const portrait = review.locator("figcaption img");

  await portrait.scrollIntoViewIfNeeded();
  await expect(portrait).toHaveCSS("width", "48px");
  await expect(portrait).toHaveCSS("height", "48px");
  await expect(review.locator("blockquote")).toBeVisible();
  await expect(review.locator("figcaption")).toContainText("TEST_COMPANY");
  await expect
    .poll(() => portrait.evaluate((image: HTMLImageElement) => image.complete))
    .toBe(true);
  await expect
    .poll(() =>
      portrait.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBe(0);
});

