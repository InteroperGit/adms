// Article navigation works with native fragments and without browser scripts.
import { expect, test } from "./fixtures";
import { viewportHeights, viewportWidths } from "./viewportSizes";

for (const javaScriptEnabled of [true, false]) {
  for (const theme of ["light", "dark"] as const) {
    test.describe(`table of contents ${theme}, JS: ${javaScriptEnabled}`, () => {
      test.use({ javaScriptEnabled });

      test("opens the matching section with keyboard-sized links", async ({
        page,
      }) => {
        await page.emulateMedia({ colorScheme: theme });
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/projects/synthetic-project-2/");

        const headingText =
          "Detailed project contents and section navigation overview";
        const navigation = page.getByRole("navigation", {
          name: headingText,
        });
        const title = navigation.getByRole("heading", {
          level: 2,
          name: headingText,
        });
        await expect(title).toBeVisible();
        expect(
          await title.evaluate((node) => node.scrollWidth <= node.clientWidth),
        ).toBe(true);
        const details = navigation.getByRole("link", {
          name: "Fixture details",
        });
        await expect(details).toHaveAttribute("href", "#fixture-details");
        await expect(details).toHaveCSS("min-height", "44px");

        await details.focus();
        await expect(details).toBeFocused();
        await page.keyboard.press("Enter");
        await expect(page).toHaveURL(/#fixture-details$/);
        const target = page.locator("#fixture-details");
        await expect(target).toBeInViewport();
        const clearance = await target.evaluate((node) =>
          Number.parseFloat(getComputedStyle(node).scrollMarginTop),
        );
        expect(clearance).toBeGreaterThan(0);
      });
    });
  }
}

test("Enter on the contents link reveals the pending heading", async ({
  page,
}) => {
  await page.setViewportSize({
    width: viewportWidths.tablet,
    height: viewportHeights.veryShort,
  });
  await page.goto("/projects/synthetic-project-2/");
  const link = page.getByRole("link", { name: "Fixture details" });
  const heading = page.getByRole("heading", { name: "Fixture details" });
  const block = page.locator(".content-block").filter({ has: heading });
  await link.evaluate((element: HTMLElement) =>
    element.focus({ preventScroll: true }),
  );
  await expect(link).toBeFocused();
  await expect(block).toHaveAttribute("data-reveal-state", "pending");
  await expect(block).toHaveCSS("opacity", "0");

  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/#fixture-details$/);
  await expect(heading).toBeInViewport();
  await expect(block).not.toHaveAttribute("data-reveal-state");
  await expect(block).toHaveCSS("opacity", "1");
  await expect(block).toHaveCSS("transition-duration", "0s");
});
