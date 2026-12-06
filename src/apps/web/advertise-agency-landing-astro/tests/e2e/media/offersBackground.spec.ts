import { expect, test } from "@tests/e2e/fixtures";

test("offer surfaces follow the default section background", async ({
  page,
}) => {
  await page.goto("/");
  const carousel = page.locator(".offers-carousel");
  const card = carousel.locator(".offers-track-card").first();

  for (const mode of ["light", "dark"]) {
    await page.locator("html").evaluate((root, value) => {
      root.setAttribute("data-theme", value);
    }, mode);
    const sectionColor = await page.evaluate(() => {
      const probe = document.createElement("div");
      probe.style.backgroundColor = "var(--color-base-100)";
      document.body.append(probe);
      const color = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return color;
    });
    await expect(carousel).toHaveCSS("background-color", sectionColor);
    await expect(card).toHaveCSS("background-color", sectionColor);
  }
});
