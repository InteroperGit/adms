import { viewportWidths, viewportHeights } from "@tests/e2e/viewportSizes";
// Header and settings browser contracts.
import { expect, test } from "@tests/e2e/fixtures";

test("mobile header hides down and returns up while scrolling", async ({
  page,
}) => {
  await page.setViewportSize({
    width: viewportWidths.mobile,
    height: viewportHeights.standard,
  });
  await page.goto("/");
  await page.locator('[data-cookie-choice="declined"]').click();
  await page.emulateMedia({ reducedMotion: "reduce" });

  const topButton = page.locator("[data-action-rail-top]");
  await expect(topButton).toBeVisible();
  await expect(topButton.locator("..")).toHaveCSS("position", "fixed");
  const topButtonBounds = await topButton.boundingBox();
  const mobileNavBounds = await page
    .locator(".mobile-bottom-nav")
    .boundingBox();
  await expect(topButton.locator("svg")).toBeVisible();
  expect(topButtonBounds).not.toBeNull();
  expect(mobileNavBounds).not.toBeNull();
  expect(topButtonBounds!.y + topButtonBounds!.height).toBeLessThanOrEqual(
    mobileNavBounds!.y,
  );
  const chat = page.locator("[data-action-rail-chat]");
  await expect(chat).toBeInViewport();
  await expect(chat.locator("..")).toHaveCSS("position", "fixed");
  const header = page.locator(".site-header");
  const rail = page.locator("[data-action-rail-host]");
  await expect(header).toHaveCSS("position", "sticky");
  await expect(rail).toHaveAttribute("inert", "");
  await expect(rail).toHaveCSS("visibility", "hidden");
  await page.mouse.wheel(0, 500);
  await expect.poll(() => header.getAttribute("data-hidden")).toBe("true");
  await expect(rail).not.toHaveAttribute("inert", "");
  await expect(rail).toHaveCSS("visibility", "visible");
  const chatBounds = await chat.boundingBox();
  const topBounds = await topButton.boundingBox();
  expect(topBounds!.y + topBounds!.height).toBeLessThanOrEqual(
    mobileNavBounds!.y,
  );
  expect(topBounds!.y + topBounds!.height).toBeLessThanOrEqual(chatBounds!.y);

  await page.mouse.wheel(0, -100);
  await expect.poll(() => header.getAttribute("data-hidden")).toBe("false");
  await expect(rail).not.toHaveAttribute("inert", "");
  await expect(rail).toHaveCSS("visibility", "visible");
  await expect(topButton).toBeVisible();
  const group = rail.locator(".action-rail-group");
  await rail.locator("[data-action-rail-collapse]").click();
  await expect(group).toHaveAttribute("inert", "");
  await expect(group).toBeHidden();
  await expect(chat).toBeVisible();
  await expect(topButton).toBeVisible();
  await rail.locator("[data-action-rail-restore]").click();
  await expect(group).not.toHaveAttribute("inert", "");
  await page.mouse.wheel(0, -1000);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(rail).toHaveAttribute("inert", "");
  await expect(rail).toHaveCSS("visibility", "hidden");
});

test("tablet and desktop headers stay in document flow", async ({ page }) => {
  for (const width of [viewportWidths.tablet, viewportWidths.largeDesktop]) {
    await page.setViewportSize({ width, height: viewportHeights.desktop });
    await page.goto("/");
    const decline = page.locator('[data-cookie-choice="declined"]');
    if (await decline.isVisible()) {
      await decline.click();
    }

    const chat = page.locator("[data-action-rail-chat]");
    await expect(chat).toBeInViewport();
    await expect(chat.locator("..")).toHaveCSS("position", "fixed");
    const header = page.locator(".site-header");
    const rail = page.locator("[data-action-rail-host]");
    await expect(header).toHaveCSS("position", "static");
    await expect(rail).toHaveAttribute("inert", "");
    await page.mouse.wheel(0, 600);
    await expect.poll(() => header.getAttribute("data-hidden")).toBe("false");
    await expect
      .poll(() => rail.getAttribute("data-header-hidden"))
      .toBe("true");
    await expect(rail).not.toHaveAttribute("inert", "");
    await expect(rail).toHaveCSS("visibility", "visible");
    await expect(rail.locator("[data-action-rail-collapse]")).toBeVisible();
    await expect(rail.locator(".action-rail-button-call")).toBeVisible();

    await page.mouse.wheel(0, -1000);
    await expect.poll(() => header.getAttribute("data-hidden")).toBe("false");
    await expect
      .poll(() => rail.getAttribute("data-header-hidden"))
      .toBe("false");
    await expect(rail).toHaveAttribute("inert", "");
  }
});

test("mobile menu shows themed links and contact actions", async ({ page }) => {
  await page.setViewportSize({
    width: viewportWidths.mobile,
    height: viewportHeights.standard,
  });
  await page.goto("/");
  await page.locator('[data-cookie-choice="declined"]').click();

  const settingsTrigger = page.locator("[data-settings-trigger]");
  const settingsSurface = settingsTrigger.locator(".settings-surface");
  const settingsColors = await settingsSurface.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      background: style.backgroundColor,
      color: style.color,
      border: style.borderColor,
    };
  });
  await settingsTrigger.hover();
  await expect(settingsSurface).toHaveCSS(
    "background-color",
    settingsColors.background,
  );
  await expect(settingsSurface).toHaveCSS("color", settingsColors.color);
  await expect(settingsSurface).toHaveCSS(
    "border-color",
    settingsColors.border,
  );
  await settingsTrigger.click();
  await expect(settingsTrigger).toHaveAttribute("aria-expanded", "true");
  const expandedColors = await settingsSurface.evaluate((element) => {
    const style = getComputedStyle(element);
    return { background: style.backgroundColor, color: style.color };
  });
  expect(expandedColors.background).not.toBe(settingsColors.background);
  expect(expandedColors.color).not.toBe(settingsColors.color);
  await settingsTrigger.click();
  await expect(settingsTrigger).toHaveAttribute("aria-expanded", "false");
  await expect(settingsSurface).toHaveCSS(
    "background-color",
    settingsColors.background,
  );
  await expect(settingsSurface).toHaveCSS("color", settingsColors.color);
  await expect(settingsSurface).toHaveCSS(
    "border-color",
    settingsColors.border,
  );
  await expect(settingsTrigger).not.toBeFocused();

  const opener = page.locator("#mobile-menu-open");
  const openerColors = await opener.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      background: style.backgroundColor,
      color: style.color,
      border: style.borderColor,
    };
  });
  await opener.hover();
  await expect(opener).toHaveCSS("background-color", openerColors.background);
  await expect(opener).toHaveCSS("color", openerColors.color);
  await expect(opener).toHaveCSS("border-color", openerColors.border);
  await opener.click();
  await opener.click();
  await expect(opener).toHaveCSS("background-color", openerColors.background);
  await expect(opener).toHaveCSS("color", openerColors.color);
  await expect(opener).toHaveCSS("border-color", openerColors.border);
  await expect(opener).not.toBeFocused();

  await page.locator("#mobile-menu-open").click();
  const menu = page.locator("#mobile-menu");
  const firstLink = menu.locator("a").first();
  const navigationColors = async () =>
    page.locator(".desktop-navigation").evaluate((element) => {
      const style = getComputedStyle(element);
      return { background: style.backgroundColor, color: style.color };
    });
  const light = await navigationColors();
  await expect(menu).toHaveCSS("background-color", light.background);
  await expect(firstLink).toHaveCSS("color", light.color);
  await expect(menu.locator('a[href^="tel:"]')).toHaveCount(2);
  await expect(menu.locator('a[href="/projects/"]')).toHaveCount(1);
  await expect(menu.locator('a[href="/#order-inquiry"]')).toHaveCount(1);
  await expect(menu.locator('a[href="/contacts/"]')).toHaveCount(1);
  await expect(menu.locator('a[href="/#contacts"]')).toHaveCount(2);

  await page.locator("html").evaluate((element) => {
    element.setAttribute("data-theme", "dark");
  });
  const dark = await navigationColors();
  await expect(menu).toHaveCSS("background-color", dark.background);
  await expect(firstLink).toHaveCSS("color", dark.color);
});

test("desktop settings show the heading above expanded theme choices", async ({
  page,
}) => {
  await page.setViewportSize({
    width: viewportWidths.largeDesktop,
    height: viewportHeights.desktop,
  });
  await page.goto("/");
  await page.locator('[data-cookie-choice="declined"]').click();
  await page.locator("[data-settings-trigger]").click();

  const panel = page.locator("[data-settings-panel]");
  const heading = panel.locator(".theme-label");
  await expect(heading).toBeVisible();
  const headingBounds = await heading.boundingBox();
  const options = panel.locator(".theme-option");
  const firstOptionBounds = await options.first().boundingBox();
  expect(headingBounds!.y + headingBounds!.height).toBeLessThan(
    firstOptionBounds!.y,
  );
  const widths = await panel
    .locator(".theme-option")
    .evaluateAll((items) =>
      items.map((item) => Math.round(item.getBoundingClientRect().width)),
    );
  expect(new Set(widths).size).toBe(1);
  expect(widths[0]).toBeGreaterThan(120);
  const bounds = await options.evaluateAll((items) =>
    items.map((item) => {
      const { left, right } = item.getBoundingClientRect();
      return { left, right };
    }),
  );
  expect(Math.round(bounds[1].left - bounds[0].right)).toBe(8);
  expect(Math.round(bounds[2].left - bounds[1].right)).toBe(8);
});

test("tablet header has navigation and a nonmodal contact menu", async ({
  page,
}) => {
  await page.setViewportSize({
    width: viewportWidths.tablet,
    height: viewportHeights.desktop,
  });
  await page.goto("/");
  await page.locator('[data-cookie-choice="declined"]').click();

  await expect(page.locator(".desktop-navigation")).toBeVisible();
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
  const opener = page.locator(".contact-menu-opener-desktop");
  await opener.click();
  const menu = page.locator("#contact-menu");
  await expect(menu).toBeVisible();
  await expect(menu).not.toHaveAttribute("aria-modal", "true");
  await expect(menu).not.toHaveCSS("position", "absolute");
  const settings = page.locator("[data-theme-settings]");
  expect(
    await settings.boundingBox().then((bounds) => bounds!.x),
  ).toBeGreaterThan(await opener.boundingBox().then((bounds) => bounds!.x));
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
});

test("configured rail modes follow viewport boundaries and reset collapse", async ({
  page,
}) => {
  await page.setViewportSize({
    width: viewportWidths.desktop,
    height: viewportHeights.desktop,
  });
  await page.goto("/");
  await page.locator('[data-cookie-choice="declined"]').click();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => window.scrollTo(0, 600));
  const rail = page.locator("[data-action-rail-host]");
  const group = rail.locator(".action-rail-group");
  const call = rail.locator(".action-rail-button-call");
  const wrapper = rail.locator(".action-rail-restore-wrapper");
  const chat = page.locator("[data-action-rail-chat]");
  const setVisibleOn = async (value: string) => {
    for (const locator of [group, call, wrapper]) {
      await locator.evaluate((element, visibleOn) => {
        element.setAttribute("data-visible-on", visibleOn);
      }, value);
    }
  };
  await chat.evaluate((element) =>
    element.setAttribute("data-visible-on", "mobile"),
  );

  await setVisibleOn("mobile");
  await page.setViewportSize({
    width: viewportWidths.mobileMax,
    height: viewportHeights.desktop,
  });
  await expect(call).toBeVisible();
  await page.setViewportSize({
    width: viewportWidths.tablet,
    height: viewportHeights.desktop,
  });
  await expect(call).toBeHidden();

  await setVisibleOn("tablet");
  for (const [width, visible] of [
    [viewportWidths.mobileMax, false],
    [viewportWidths.tablet, true],
    [viewportWidths.tabletMax, true],
    [viewportWidths.desktop, false],
  ] as const) {
    await page.setViewportSize({ width, height: viewportHeights.desktop });
    if (visible) {
      await expect(call).toBeVisible();
    } else {
      await expect(call).toBeHidden();
    }
  }

  await setVisibleOn("desktop");
  for (const [width, visible] of [
    [viewportWidths.tabletMax, false],
    [viewportWidths.desktop, true],
  ] as const) {
    await page.setViewportSize({ width, height: viewportHeights.desktop });
    if (visible) {
      await expect(call).toBeVisible();
    } else {
      await expect(call).toBeHidden();
    }
  }

  await setVisibleOn("desktop tablet");
  for (const width of [
    viewportWidths.tablet,
    viewportWidths.tabletMax,
    viewportWidths.desktop,
  ]) {
    await page.setViewportSize({ width, height: viewportHeights.desktop });
    await expect(call).toBeVisible();
    await expect(chat).toBeHidden();
  }
  await rail.locator("[data-action-rail-collapse]").click();
  await expect(rail.locator("[data-action-rail-restore]")).toBeVisible();
  await page.setViewportSize({
    width: viewportWidths.mobileMax,
    height: viewportHeights.desktop,
  });
  await expect(group).toBeHidden();
  await expect(rail.locator("[data-action-rail-restore]")).toBeHidden();
  await expect(chat).toBeVisible();
  await expect(rail).toHaveAttribute("data-collapsed", "false");
  await expect(page.locator("[data-action-rail-top]")).toBeVisible();
  await page.locator("[data-action-rail-top]").click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await page.evaluate(() => window.scrollTo(0, 600));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(600);
  await page.setViewportSize({
    width: viewportWidths.tablet,
    height: viewportHeights.desktop,
  });
  await expect(group).toBeVisible();
  await expect(rail.locator("[data-action-rail-collapse]")).toBeVisible();
});
