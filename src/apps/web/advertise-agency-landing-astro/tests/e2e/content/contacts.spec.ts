// Exercise the contacts route with isolated content and external requests.
import { expect, test } from "@tests/e2e/fixtures";

test("visitors reach contacts from desktop navigation and the sitemap", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await page.locator('[data-cookie-choice="declined"]').click();
  await page.locator('.desktop-navigation a[href="/contacts/"]').click();
  await expect(page).toHaveURL(/\/contacts\/$/);
  await expect(page.locator("main h1")).toHaveText("Контакты");
  await page.goto("/sitemap/");
  await page
    .locator('#sitemap-primary-heading + ul a[href="/contacts/"]')
    .click();
  await expect(page).toHaveURL(/\/contacts\/$/);
});

test("both mobile menus lead to the contacts page", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  await page.locator('[data-cookie-choice="declined"]').click();
  await page.locator("#mobile-menu-open").click();
  await page.locator('#mobile-menu a[href="/contacts/"]').click();
  await expect(page).toHaveURL(/\/contacts\/$/);
  await expect(page.locator("#mobile-menu")).toBeHidden();
  await page.goto("/");
  await page.locator('.mobile-bottom-nav a[href="/contacts/"]').click();
  await expect(page).toHaveURL(/\/contacts\/$/);
});

test("contacts remain usable across themes, widths and larger text", async ({
  page,
}) => {
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.goto("/contacts/");
    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      colorScheme,
    );
    for (const width of [320, 900, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await expect(page.locator("main h1")).toBeVisible();
      await expect(page.locator("#contacts h2")).toBeVisible();
      await expect(page.locator("#order-inquiry h2")).toBeVisible();
      expect(
        await page.locator("html").evaluate((root) => {
          return root.scrollWidth <= root.clientWidth;
        }),
      ).toBe(true);
    }
    await page.setViewportSize({ width: 320, height: 800 });
    await page.locator("html").evaluate((root) => {
      root.style.fontSize = "200%";
    });
    const email = page.locator('#contacts a[href^="mailto:"]');
    // Enter keyboard modality without relying on OS link traversal settings.
    await page.keyboard.press("Tab");
    await email.focus();
    await expect(email).toBeFocused();
    await expect(email).toHaveCSS("outline-style", "solid");
    expect(
      await page.locator("html").evaluate((root) => {
        return root.scrollWidth <= root.clientWidth;
      }),
    ).toBe(true);
  }
});

test("contacts show the local map when the integration is off", async ({
  page,
}) => {
  await page.goto("/contacts/");
  const image = page.locator("#contacts .contact-map img");
  await image.scrollIntoViewIfNeeded();
  await expect(image).toBeVisible();
  await expect
    .poll(() => image.evaluate((img) => (img as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
});

test.describe("contacts without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("contact links and inquiry guidance work without scripts", async ({
    page,
  }) => {
    await page.goto("/contacts/");
    await expect(page.locator("#contacts")).toContainText("TEST_ADDRESS");
    await expect(page.locator('#contacts a[href^="mailto:"]')).toBeVisible();
    const inquiry = page.locator("#order-inquiry");
    await expect(inquiry.locator("noscript")).toBeVisible();
    await expect(inquiry.locator('[type="submit"]')).toBeDisabled();
  });
});
