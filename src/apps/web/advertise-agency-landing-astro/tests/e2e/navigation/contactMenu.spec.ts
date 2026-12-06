import { viewportWidths, viewportHeights } from "@tests/e2e/viewportSizes";
// Desktop contact menu browser contracts.
import { expect, test } from "@tests/e2e/fixtures";

for (const width of [1024, 1280, 1440]) {
  test(`desktop contacts align with their icons at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page
      .locator(".header-layout .header-address-value")
      .evaluate((element) => {
        element.textContent = "г. Череповец, ул. Металлургов, д. 9";
      });
    for (const name of ["address", "call"]) {
      const iconLink = await page
        .locator(`.header-layout .header-${name}-link`)
        .boundingBox();
      const text = await page
        .locator(`.header-layout .header-${name}-text`)
        .boundingBox();
      const label = await page
        .locator(`.header-layout .header-${name}-label`)
        .boundingBox();
      const value = await page
        .locator(`.header-layout .header-${name}-value`)
        .boundingBox();
      const labelFontSize = await page
        .locator(`.header-layout .header-${name}-label`)
        .evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
      const valueFontSize = await page
        .locator(`.header-layout .header-${name}-value`)
        .evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
      const rootFontSize = await page.locator("html").evaluate((element) => {
        return parseFloat(getComputedStyle(element).fontSize);
      });
      expect(iconLink).not.toBeNull();
      expect(text).not.toBeNull();
      expect(label).not.toBeNull();
      expect(value).not.toBeNull();
      expect(text!.y).toBeCloseTo(iconLink!.y, 0);
      expect(label!.y).toBeCloseTo(
        text!.y + labelFontSize * 0.6 + rootFontSize * 0.125,
        0,
      );
      expect(value!.y + value!.height).toBeCloseTo(
        text!.y + text!.height + valueFontSize * 0.4,
        0,
      );
    }
  });
}

test("desktop contacts preserve choices and control alignment", async ({
  page,
}) => {
  await page.setViewportSize({
    width: viewportWidths.largeDesktop,
    height: viewportHeights.desktop,
  });
  await page.goto("/");
  await page.locator('[data-cookie-choice="declined"]').click();

  const address = page.locator(".header-layout .header-address");
  await expect(address).toBeVisible();
  const addressLink = address.locator(".header-address-value");
  await expect(addressLink).toHaveAttribute("href", "/#contacts");
  await addressLink.hover();
  await expect(addressLink).toHaveCSS("text-decoration-line", "underline");
  await addressLink.click();
  await expect(page).toHaveURL(/\/#contacts$/);
  await expect(page.locator(".desktop-navigation")).toBeVisible();
  const call = page.locator(".header-layout .header-call");
  await expect(call).toContainText("TEST_PHONE");
  await expect(call.locator(".header-call-value")).toHaveAttribute(
    "href",
    /^tel:/,
  );
  const addressBounds = await address.boundingBox();
  const callBounds = await call.boundingBox();
  expect(callBounds!.x).toBeGreaterThanOrEqual(
    addressBounds!.x + addressBounds!.width,
  );
  const settingsTrigger = page.locator("[data-settings-trigger]");
  const settingsPanel = page.locator("[data-settings-panel]");
  await settingsTrigger.click();
  await expect(settingsPanel).toBeVisible();
  await settingsTrigger.click();
  await expect(settingsPanel).toBeHidden();
  await expect(settingsTrigger).not.toBeFocused();

  const opener = page.locator(".contact-menu-opener-desktop");
  await expect(opener.locator(".lucide-message-circle")).toBeVisible();
  await expect(opener.locator(".lucide-phone")).toHaveCount(0);
  await opener.click();
  const dialog = page.locator("#contact-menu");
  await expect(dialog).toBeVisible();
  await expect(
    dialog.locator("[data-contact-options] .mobile-call-option"),
  ).toBeHidden();
  await dialog.locator("[data-callback-start]").click();
  await expect(dialog).toBeHidden();
  await expect(opener).toHaveAttribute("aria-expanded", "false");
  const callback = page.locator("#callback-dialog");
  await expect(callback).toBeVisible();
  await expect(callback).toHaveAccessibleName("Обратный звонок");
  expect(await callback.evaluate((element) => element.matches(":modal"))).toBe(
    true,
  );
  await expect(callback.locator('[type="submit"]')).toBeDisabled();
  const callbackBounds = await callback.boundingBox();
  expect(callbackBounds?.x).toBe(0);
  expect(callbackBounds?.y).toBe(0);
  expect(callbackBounds?.width).toBe(viewportWidths.largeDesktop);
  expect(callbackBounds?.height).toBe(viewportHeights.desktop);
  await page.keyboard.press("Escape");
  await expect(callback).toBeHidden();
  await expect(opener).toBeFocused();
  await opener.click();
  await expect(dialog).toBeVisible();
  await expect(callback).toBeHidden();
  await expect(dialog.locator("[data-contact-options]")).toBeVisible();
  await dialog.locator("[data-callback-start]").click();
  await expect(callback).toBeVisible();
  await callback.locator("[data-callback-close]").click();
  await expect(callback).toBeHidden();
  await expect(opener).toBeFocused();
  await opener.click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});
