import { expect, test } from "@tests/e2e/fixtures";

test("project and service catalog headings share their typography", async ({
  page,
}) => {
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const styles = [];
    for (const path of ["/services/", "/projects/", "/projects/page/2/"]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      if (path.startsWith("/projects/")) {
        await expect(page.locator(".catalog-intro")).toHaveCSS(
          "overflow-wrap",
          "break-word",
        );
        await expect(page.locator(".catalog-page")).toHaveCSS(
          "overflow-wrap",
          "normal",
        );
      }
      styles.push(
        await page.locator("main .catalog-intro").evaluate((intro) => {
          const properties = (selector: string) => {
            const style = getComputedStyle(intro.querySelector(selector)!);
            return {
              fontFamily: style.fontFamily,
              fontSize: style.fontSize,
              fontWeight: style.fontWeight,
              lineHeight: style.lineHeight,
              textTransform: style.textTransform,
              color: style.color,
            };
          };
          return { heading: properties("h1"), subtitle: properties("p") };
        }),
      );
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
    expect(styles[1]).toEqual(styles[0]);
    expect(styles[2]).toEqual(styles[0]);
  }
});
