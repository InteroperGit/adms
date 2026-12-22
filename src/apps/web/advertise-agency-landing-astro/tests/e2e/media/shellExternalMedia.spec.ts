// Check local shell media while the shared fixture blocks external hosts.
import { expect, test } from "@tests/e2e/fixtures";

test("keeps local shell fallbacks available", async ({ page }) => {
  await page.goto("/");

  const logo = page.locator("header .brand-logo");
  await expect(logo).toHaveAttribute("width", "64");
  await expect(logo).toHaveAttribute("height", "64");
  await expect(logo).not.toHaveAttribute("loading", "lazy");
  await expect(logo).toHaveAttribute(
    "src",
    /^\/_astro\/butterfly-logo\.[\w.-]+\.svg$/,
  );
  await expect
    .poll(() => logo.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);

  const map = page.locator(".contact-map .responsive-image-frame img");
  await expect(map).toHaveAttribute("src", /^\/_astro\/favicon\.[\w.-]+\.svg$/);
  await expect(map).toHaveAttribute("loading", "lazy");
  await map.scrollIntoViewIfNeeded();
  await expect
    .poll(() => map.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  await expect(page.locator(".contact-map iframe")).toHaveCount(0);

  const reviews = page.locator(".yandex-reviews");
  await expect(reviews.locator("iframe")).toHaveCount(0);
  const reviewImage = reviews.locator("img");
  await expect(reviewImage).toHaveAttribute(
    "src",
    /^\/_astro\/favicon\.[\w.-]+\.svg$/,
  );
  await reviewImage.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      reviewImage.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
  await expect(reviews.locator("img")).toHaveAttribute(
    "alt",
    "Synthetic review placeholder",
  );
  await expect(reviews.locator("a")).toHaveAttribute(
    "href",
    "https://yandex.ru/maps/org/1/reviews/",
  );
});
