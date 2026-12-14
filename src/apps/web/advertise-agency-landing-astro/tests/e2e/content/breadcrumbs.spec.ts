import { expect, test } from "@tests/e2e/fixtures";

const routes = [
  { path: "/services/", current: "TEST_CATALOG_HEADING" },
  { path: "/projects/", current: "Проекты" },
  { path: "/projects/page/2/", current: "Проекты" },
];

test("catalog breadcrumbs precede headings and adapt to narrow screens", async ({
  page,
  browserName,
}) => {
  for (const { path, current } of routes) {
    await page.goto(path);
    const breadcrumbs = page.getByRole("navigation", {
      name: "Хлебные крошки",
    });
    const home = breadcrumbs.getByRole("link", { name: "Главная" });
    const currentItem = breadcrumbs.locator('[aria-current="page"]');
    await expect(home).toHaveAttribute("href", "/");
    await expect(currentItem).toHaveText(current);
    await expect(currentItem.locator("a")).toHaveCount(0);

    for (const theme of ["light", "dark"]) {
      await page.locator("html").evaluate((element, value) => {
        element.setAttribute("data-theme", value);
      }, theme);
      for (const width of [320, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        await expect(breadcrumbs).toBeVisible();
        const trail = (await breadcrumbs.boundingBox())!;
        const heading = (await page.locator("main h1").boundingBox())!;
        expect(trail.y + trail.height).toBeLessThanOrEqual(heading.y);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
      }
    }

    await home.focus();
    await page.keyboard.press("Tab");
    // Windows WebKit skips native links in its default Tab sequence.
    if (browserName === "webkit") {
      await home.focus();
    } else {
      await page.keyboard.press("Shift+Tab");
    }
    await expect(home).toBeFocused();
    await expect(home).toHaveCSS("text-decoration-line", "underline");
    await page.setViewportSize({ width: 320, height: 900 });
    await currentItem.evaluate((element) => {
      element.textContent = "LongUnbrokenBreadcrumbLabel".repeat(8);
    });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("breadcrumb links return to the home page", async ({ page }) => {
    for (const { path } of routes) {
      await page.goto(path);
      const breadcrumbs = page.getByRole("navigation", {
        name: "Хлебные крошки",
      });
      await breadcrumbs.getByRole("link", { name: "Главная" }).click();
      await expect(page).toHaveURL("/");
    }
  });
});
