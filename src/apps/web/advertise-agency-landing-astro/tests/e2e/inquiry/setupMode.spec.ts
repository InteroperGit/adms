import { expect, test } from "@tests/e2e/fixtures";

test.skip(
  process.env.E2E_DEVELOPMENT_MODE !== "1",
  "Requires setup fixture build",
);

test("development keeps providers local and preserves inquiry input", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    if (/yandex|__fixture\/inquiry/.test(request.url())) {
      requests.push(request.url());
    }
  });
  await page.goto("/");
  await expect(page.locator("#contacts iframe")).toHaveCount(0);
  await expect(page.locator(".yandex-reviews-placeholder")).toBeVisible();
  const form = page.locator("#order-inquiry form");
  await expect(form).toHaveAttribute("data-enabled", "false");
  const name = form.locator('[name="name"]');
  await name.fill("Synthetic visitor");
  await form.locator('[name="consent"]').check();
  await expect(form.locator('[type="submit"]')).toBeDisabled();
  await expect(name).toHaveValue("Synthetic visitor");
  expect(requests).toEqual([]);
});

test("development provides fallbacks without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("#contacts iframe")).toHaveCount(0);
  await expect(page.locator(".yandex-reviews-placeholder")).toBeVisible();
  await expect(
    page.locator("#order-inquiry button[type=submit]"),
  ).toBeDisabled();
  await expect(page.locator("#order-inquiry noscript")).toBeAttached();
  await context.close();
});
