import { expect, test } from "@tests/e2e/fixtures";

for (const width of [320, 1280]) {
  test(`download is readable and keyboard reachable at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 720 });
    await page.goto("/__e2e/download/");
    const link = page.getByRole("link", {
      name: /exceptionally long synthetic/i,
    });
    await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
    await expect(link).toHaveAttribute("href", "/files/example.pdf");
    await expect(link).toHaveAttribute("download", "");
    await expect(link).toContainText("PDF");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  });
}
