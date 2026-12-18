import { viewportWidths, viewportHeights } from "@tests/e2e/viewportSizes";
// Comparison data has one accessible view and a keyboard scroll fallback.
import { expect, test } from "@tests/e2e/fixtures";

for (const javaScriptEnabled of [true, false]) {
  test.describe(`comparison with JavaScript ${javaScriptEnabled}`, () => {
    test.use({ javaScriptEnabled });

    for (const width of [
      viewportWidths.narrow,
      viewportWidths.tablet,
      viewportWidths.largeDesktop,
    ]) {
      test(`one readable representation at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: viewportHeights.desktop });
        await page.goto("/projects/synthetic-project-1/");
        const block = page.locator("#e2e-table .content-table");
        const table = block.locator("table");
        const stack = block.locator(".table-stack");

        const values = await table.locator("tbody td").allTextContents();
        expect(await stack.locator("dd").allTextContents()).toEqual(values);
        await expect(table.locator('th[scope="col"]')).toHaveCount(8);
        const labels = await table.locator("th").allTextContents();
        expect(await stack.locator("dt").allTextContents()).toEqual([
          ...labels,
          ...labels,
        ]);

        if (width < viewportWidths.tablet) {
          await expect(table).toBeHidden();
          await expect(stack).toBeVisible();
          await expect(block.getByRole("table")).toHaveCount(0);
          await expect(block.getByRole("definition")).toHaveCount(16);
        } else {
          await expect(table).toBeVisible();
          await expect(stack).toBeHidden();
          await expect(block.getByRole("definition")).toHaveCount(0);
          await expect(block.getByRole("cell")).toHaveCount(16);
        }

        const row = block
          .locator(width < viewportWidths.tablet ? "dl" : "tbody tr")
          .first();
        await row.focus();
        await expect(row).toBeFocused();
        const focused =
          width < viewportWidths.tablet ? row : row.locator("td").first();
        await expect(focused).toHaveCSS("outline-style", "solid");
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
        ).toBe(true);

        await page.emulateMedia({ media: "print" });
        await expect(table).toBeVisible();
        await expect(stack).toBeHidden();
        await expect(block.getByRole("cell")).toHaveCount(16);
        await expect(block.getByRole("definition")).toHaveCount(0);
      });
    }
  });
}

for (const javaScriptEnabled of [true, false]) {
  for (const colorScheme of ["light", "dark"] as const) {
    test.describe(`horizontal scrolling, ${colorScheme}, JS ${javaScriptEnabled}`, () => {
      test.use({ javaScriptEnabled, colorScheme });

      test("scrolls wide tables at each viewport width", async ({ page }) => {
        for (const width of [
          viewportWidths.narrow,
          viewportWidths.tablet,
          viewportWidths.largeDesktop,
        ]) {
          await page.setViewportSize({
            width,
            height: viewportHeights.desktop,
          });
          await page.goto("/projects/synthetic-project-1/");
          const tableIds =
            width < viewportWidths.tablet
              ? ["e2e-table-mobile"]
              : ["e2e-table", "e2e-table-mobile"];

          for (const id of tableIds) {
            const block = page.locator(`#${id}`);
            const table = block.getByRole("table");
            const region = block.getByRole("region");
            const hint = block.locator(".scroll-hint");
            const first = table.getByRole("columnheader").first();
            await expect(table).toBeVisible();
            await expect(block.getByRole("definition")).toHaveCount(0);
            await expect(first).toHaveCSS("position", "sticky");
            await expect(first).toHaveCSS(
              "background-color",
              colorScheme === "dark" && javaScriptEnabled
                ? "rgb(74, 40, 28)"
                : "rgb(82, 42, 29)",
            );
            expect(
              await region.evaluate(
                (node) => node.scrollWidth > node.clientWidth,
              ),
            ).toBe(true);
            if (javaScriptEnabled) {
              await expect(hint).toBeVisible();
            } else {
              await expect(hint).toBeHidden();
            }

            await region.focus();
            await expect(region).toHaveCSS("outline-style", "solid");
            await page.keyboard.press("ArrowRight");
            await expect
              .poll(() => region.evaluate((node) => node.scrollLeft))
              .toBeGreaterThan(0);

            await table
              .getByRole("columnheader")
              .last()
              .scrollIntoViewIfNeeded();
            expect(
              await region.evaluate((node) => {
                const last = node.querySelector("th:last-child");
                return (
                  last &&
                  last.getBoundingClientRect().right <=
                    node.getBoundingClientRect().right + 1
                );
              }),
            ).toBe(true);
            expect(
              await page.evaluate(
                () => document.documentElement.scrollWidth <= innerWidth + 1,
              ),
            ).toBe(true);
          }
        }
      });
    });
  }
}
