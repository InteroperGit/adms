import { expect, test } from "@tests/e2e/fixtures";
import { activeThemeName } from "@tests/e2e/support/activeTheme";

test.skip(activeThemeName !== "terra", "Checks the active Terra package");

for (const [theme, colors] of Object.entries({
  light: {
    field: "rgb(255, 255, 255)",
    error: "rgb(179, 38, 30)",
    focus: "rgb(179, 58, 8)",
    tile: "rgb(82, 42, 29)",
    description: "rgb(61, 56, 53)",
    price: "rgb(227, 30, 36)",
  },
  dark: {
    field: "rgb(33, 30, 28)",
    error: "rgb(255, 138, 128)",
    focus: "rgb(255, 176, 103)",
    tile: "rgb(74, 40, 28)",
    description: "rgb(217, 209, 202)",
    price: "rgb(255, 75, 79)",
  },
})) {
  test(`Terra surfaces and inquiry states in ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme as "light" | "dark" });
    await page.goto("/");
    const cta = page.locator("#introduction .site-button--cta");
    await expect(cta).toHaveCSS("background-color", "rgb(179, 58, 8)");
    await expect(cta).toHaveCSS("color", "rgb(255, 255, 255)");
    const hoverColor = await page.evaluate(() => {
      const sample = document.createElement("span");
      sample.style.color = "color-mix(in srgb, #b33a08 85%, white)";
      document.body.append(sample);
      const color = getComputedStyle(sample).color;
      sample.remove();
      return color;
    });
    await cta.hover();
    await expect(cta).toHaveCSS("background-color", hoverColor);
    const field = page.locator("#inquiry-name");
    await expect(field).toHaveCSS("background-color", colors.field);
    await expect(page.locator(".solution-item").first()).toHaveCSS(
      "background-color",
      colors.field,
    );
    await expect(page.locator(".solution-summary").first()).toHaveCSS(
      "color",
      colors.description,
    );
    await expect(page.locator(".pricing-amount").first()).toHaveCSS(
      "color",
      colors.price,
    );
    await expect(page.locator(".inquiry-field label span").first()).toHaveCSS(
      "color",
      colors.error,
    );
    await field.focus();
    await expect(field).toHaveCSS("outline-color", colors.focus);
    await field.evaluate((element) =>
      element.setAttribute("aria-invalid", "true"),
    );
    await expect(field).toHaveCSS("border-color", colors.error);
    await expect(page.locator(".contact-panel")).toHaveCSS(
      "background-color",
      colors.tile,
    );
    await expect(
      page.locator(".contact-panel .contact-action").first(),
    ).toHaveCSS("color", "rgb(255, 255, 255)");
  });
}
