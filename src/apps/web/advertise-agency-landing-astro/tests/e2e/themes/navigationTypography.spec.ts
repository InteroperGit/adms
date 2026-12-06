import { expect, test } from "@tests/e2e/fixtures";

for (const theme of ["classic", "terra"] as const) {
  for (const width of [900, 1440]) {
    test(`${theme} navigation uses its menu typography at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/__e2e/themes/${theme}/typography/`);
      await page.evaluate(() => document.fonts.ready);
      const link = page.locator(".bar-link");
      const role = page.locator('[data-role="menu"]');
      for (const property of [
        "font-family",
        "font-size",
        "font-weight",
        "text-transform",
        "letter-spacing",
      ]) {
        const expected = await role.evaluate(
          (element, name) => getComputedStyle(element).getPropertyValue(name),
          property,
        );
        await expect(link).toHaveCSS(property, expected);
      }
      await expect(link).toHaveCSS(
        "font-family",
        theme === "terra" ? /Oswald/ : /Segoe UI/,
      );
    });
  }
}
