// Browser contracts for the reviews route, navigation and inquiry form.
import { expect, test } from "@tests/e2e/fixtures";
import { fillInquiry } from "@tests/e2e/support/inquiry";

test("reviews page is linked from menus and keeps the Yandex action", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/reviews/");
  await expect(page.locator("main h1")).toHaveText("TEST_TITLE");
  await expect(page.locator("main h1")).toHaveCount(1);
  await expect(page.locator("#reviews")).toBeVisible();
  await expect(page.locator("#order-inquiry")).toBeVisible();
  await expect(page.locator("#reviews")).toHaveAttribute(
    "aria-label",
    "TEST_TITLE",
  );
  await expect(page.locator('#reviews a[target="_blank"]')).toHaveText(
    "Все отзывы (откроется в новой вкладке)",
  );
  await expect(page.locator("#reviews a[target=_blank]")).toHaveAttribute(
    "href",
    /https:\/\/yandex\.ru\/maps\/org\/\d+\/reviews\//,
  );
  await expect(page.locator('#reviews a[href*="yandex.ru/maps/"]')).toHaveCount(
    1,
  );
  await expect(page.locator("#reviews .yandex-reviews")).toBeVisible();
  await page.goto("/");
  await expect(page.locator('#reviews a[href="/reviews/"]')).toHaveText(
    "TEST_LABEL",
  );
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(
    page.locator('.desktop-navigation a[href="/reviews/"]'),
  ).toBeVisible();
  await page.locator('#reviews a[href="/reviews/"]').click();
  await expect(page).toHaveURL(/\/reviews\/$/);
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/reviews/");
  await expect(page.locator("#mobile-menu-open")).toBeVisible();
  await page.locator("#mobile-menu-open").click();
  await expect(page.locator('#mobile-menu a[href="/reviews/"]')).toBeVisible();
  await expect(
    page.locator('.mobile-bottom-nav a[href="/reviews/"]'),
  ).toBeVisible();
  await page.locator('#mobile-menu a[href="/reviews/"]').click();
  await expect(page).toHaveURL(/\/reviews\/$/);
});

test("reviews inquiry accepts an isolated fixture response", async ({
  page,
}) => {
  let requestCount = 0;
  await page.route("**/reviews/", async (route) => {
    const response = await route.fetch();
    const html = await response.text();
    await route.fulfill({
      response,
      body: html.replace(
        /(data-inquiry[^>]*data-enabled=")(?:true|false)(")/,
        "$1true$2",
      ),
    });
  });
  await page.route("**/__fixture/inquiry", async (route) => {
    requestCount += 1;
    await route.fulfill({
      status: requestCount === 1 ? 503 : 200,
      json:
        requestCount === 1
          ? { accepted: false }
          : { accepted: true, receiptId: "reviews-fixture-receipt" },
    });
  });
  await page.goto("/reviews/");
  const form = page.locator("#order-inquiry form");
  expect(
    await form.evaluate((element) =>
      (element as HTMLFormElement).checkValidity(),
    ),
  ).toBe(false);
  await fillInquiry(page);
  await form.locator('[type="submit"]').click();
  await expect(form.locator('[role="status"]')).toContainText("TEST_FAILURE");
  await expect(form.locator('[name="name"]')).toHaveValue("Synthetic visitor");
  await expect(form.locator('[name="message"]')).toHaveValue(
    "Synthetic inquiry",
  );
  await form.locator('[type="submit"]').click();
  await expect(form.locator('[role="status"]')).toContainText("TEST_SUCCESS");
  expect(requestCount).toBe(2);
});

test("reviews page reflows across themes and viewport sizes", async ({
  page,
}) => {
  for (const colorScheme of ["light", "dark"] as const) {
    for (const width of [320, 900, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto("/reviews/");
      await expect(page.locator("main h1")).toBeVisible();
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth + 1,
        ),
      ).toBe(true);
    }
  }
});
