// Exercise footer disclosures, responsive layouts and themes in real browsers.
import { expect, test } from "./fixtures";

for (const width of [390, 900, 1280]) {
  for (const theme of ["light", "dark"] as const) {
    test(`footer works at ${width}px in ${theme} mode`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.emulateMedia({ colorScheme: theme });
      await page.goto("/");
      const footer = page.locator("footer");
      const group = footer.locator("details[data-footer-group]").first();
      const summary = group.locator("summary");
      await expect(footer.locator(".footer-socials a")).toHaveCount(3);
      await expect(
        footer.locator("[data-cookie-settings-trigger]"),
      ).toBeVisible();
      if (width < 835) {
        await expect(group).not.toHaveAttribute("open", "");
        await summary.focus();
        await expect(summary).toBeFocused();
        await page.keyboard.press("Enter");
        await expect(group).toHaveAttribute("open", "");
        await expect(group.locator("nav a").first()).toBeVisible();
      } else {
        await expect(group).toHaveAttribute("open", "");
        await expect(group.locator("nav a").first()).toBeVisible();
        await expect(summary).toHaveAttribute("tabindex", "-1");
      }
    });
  }
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("footer navigation can be opened natively", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto("/");
    const group = page.locator("footer details[data-footer-group]").first();
    await group.locator("summary").click();
    await expect(group).toHaveAttribute("open", "");
    await expect(group.locator("nav a").first()).toBeVisible();
  });
});
