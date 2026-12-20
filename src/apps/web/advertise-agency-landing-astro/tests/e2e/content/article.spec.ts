import { expect, test } from "@tests/e2e/fixtures";

const routes = ["/services/neon/", "/projects/synthetic-project-1/"];

test("article headings and content remain usable across themes and widths", async ({
  page,
}) => {
  const headingSizes = new Map<string, string>();
  for (const path of routes) {
    await page.goto(path);
    const article = page.locator("main article");
    const heading = article.locator("h1");
    const breadcrumbs = article.getByRole("navigation", {
      name: "Хлебные крошки",
    });
    await expect(heading).toHaveCount(1);
    await expect(breadcrumbs.locator('[aria-current="page"]')).toHaveText(
      (await heading.textContent()) ?? "",
    );
    for (const theme of ["light", "dark"]) {
      await page.locator("html").evaluate((element, value) => {
        element.setAttribute("data-theme", value);
      }, theme);
      for (const width of [320, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        await expect(heading).toBeVisible();
        await expect(article.locator(".content-blocks")).toBeVisible();
        const size = await heading.evaluate(
          (element) => getComputedStyle(element).fontSize,
        );
        const key = `${theme}-${width}`;
        if (headingSizes.has(key)) {
          expect(size).toBe(headingSizes.get(key));
        } else {
          headingSizes.set(key, size);
        }
        const trail = (await breadcrumbs.boundingBox())!;
        const title = (await heading.boundingBox())!;
        expect(trail.y + trail.height).toBeLessThanOrEqual(title.y);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
      }
    }
    const home = breadcrumbs.getByRole("link", { name: "Главная" });
    await home.focus();
    await expect(home).toBeFocused();
    await expect(home).toHaveCSS("text-decoration-line", "underline");
    if (path.startsWith("/projects/")) {
      const metadata = article.locator(".project-meta");
      const blocks = article.locator(".content-blocks");
      expect((await metadata.boundingBox())!.y).toBeLessThan(
        (await blocks.boundingBox())!.y,
      );
    }
  }
  await page.goto("/projects/");
  const pageTitleSize = await page
    .locator("main h1")
    .evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
  expect(parseFloat(headingSizes.get("dark-1280")!)).toBeLessThan(
    pageTitleSize,
  );
});

test("project breadcrumb rejects an unsafe saved catalog URL", async ({
  page,
}) => {
  await page.goto("/projects/");
  await page.evaluate(() => {
    sessionStorage.setItem("project-catalog-return", "https://example.org/");
  });
  await page.goto("/projects/synthetic-project-1/");
  await expect(page.locator("[data-project-catalog-return]")).toHaveAttribute(
    "href",
    "/projects/",
  );
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("both articles retain their content and native breadcrumbs", async ({
    page,
  }) => {
    for (const path of routes) {
      await page.goto(path);
      const article = page.locator("main article");
      await expect(article.locator("h1")).toBeVisible();
      await expect(article.locator(".content-blocks")).toBeVisible();
      await expect(article.locator('nav a[href="/"]')).toBeVisible();
    }
    await expect(page.locator("[data-project-catalog-return]")).toHaveAttribute(
      "href",
      "/projects/",
    );
  });
});
